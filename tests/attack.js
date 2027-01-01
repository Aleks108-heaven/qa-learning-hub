// Red-team harness: tries real attacks against the running app in headless Edge (CDP).
const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs'), os = require('os');
// Browser: set BROWSER to a Chromium/Edge/Chrome executable, otherwise common install paths are tried.
const edge = process.env.BROWSER || [
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].find(p => fs.existsSync(p));
if (!edge) { console.error('No browser found. Set BROWSER=/path/to/chrome-or-edge'); process.exit(2); }
const sp = os.tmpdir(), part = process.argv[2] || 'all', port = { inputs: '9337', payloads: '9338', files: '9339' }[part] || '9334', base = process.env.BASE_URL || 'http://localhost:8766/index.html';
const proc = spawn(edge, ['--headless=new', '--no-first-run', ...(process.env.NO_SANDBOX ? ['--no-sandbox'] : []), '--disable-gpu', '--remote-debugging-port=' + port, '--user-data-dir=' + require('path').join(sp, 'qahub-test-profile-' + port), '--window-size=1280,900', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const getJson = url => new Promise((res, rej) => http.get(url, r => { let d = ''; r.on('data', c => d += c); r.on('end', () => res(JSON.parse(d))); }).on('error', rej));
(async () => {
  let targets;
  for (let i = 0; i < 40; i++) { try { targets = await getJson('http://127.0.0.1:' + port + '/json'); break; } catch (e) { await sleep(250); } }
  const page = targets.find(t => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  let id = 0; const pending = {}; let errors = []; let dialogs = []; const csp = []; let loads = 0;
  ws.onmessage = m => {
    const d = JSON.parse(m.data);
    if (d.id && pending[d.id]) { pending[d.id](d); delete pending[d.id]; }
    if (d.method === 'Page.loadEventFired') loads++;
    if (d.method === 'Runtime.exceptionThrown') errors.push((d.params.exceptionDetails.exception || {}).description || d.params.exceptionDetails.text);
    if (d.method === 'Page.javascriptDialogOpening') { dialogs.push(d.params.message); send('Page.handleJavaScriptDialog', { accept: true }); }
    if (d.method === 'Log.entryAdded' && /Content Security Policy|Refused/i.test(d.params.entry.text)) csp.push(d.params.entry.text.slice(0, 120));
  };
  const send = (method, params) => new Promise(r => { const i = ++id; pending[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async expr => { const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }); return r.result.exceptionDetails ? 'EXC: ' + r.result.exceptionDetails.text : r.result.result.value; };
  await send('Runtime.enable'); await send('Page.enable'); await send('Log.enable');
  const out = [];
  const rec = (name, vulnerable, detail) => out.push((vulnerable ? 'VULNERABLE ' : 'held       ') + name + (detail ? '  [' + detail + ']' : ''));
  // Runs an action that loads a document and waits for its load event, then lets late handlers (a broken image's onerror) fire.
  const loaded = async (action, settle) => {
    const seen = loads; await action();
    for (let i = 0; i < 400 && loads === seen; i++) await sleep(25);
    if (loads === seen) throw new Error('the page did not load within 10 s');
    await sleep(settle);
  };
  const nav = async (hash, setup) => {
    errors = []; dialogs = [];
    await loaded(() => send('Page.navigate', { url: base }), 50);
    if (setup) { await ev(setup); }
    if (!hash) return loaded(() => send('Page.navigate', { url: base }), 350);
    await send('Page.navigate', { url: base + hash }); await sleep(350);   // same document: only the route changes
    await loaded(() => send('Page.reload'), 350);                          // and once more as a cold start
  };

  // Independent parts: "core" (routes, storage, CSP), "inputs" (free text, newer pages), "payloads" (a wide list of hostile strings in every
  // input) and "files" (broken storage, hostile progress files, sanitizer bypasses). tools/verify.js runs them side by side; no argument runs all.
  const runs = p => part === 'all' || part === p;
  if (runs('core')) {
  // A1: reflected DOM XSS through hash route ids
  for (const h of ['#/module/<img src=x onerror=alert(1)>', '#/quiz/"><img src=x onerror=alert(2)>', '#/module/%3Cimg%20src%3Dx%20onerror%3Dalert(3)%3E', "#/quiz/'-alert(4)-'"]) {
    await nav(h);
    rec('A1 XSS via hash route ' + h.slice(0, 30), dialogs.length > 0 || (await ev("!!document.querySelector('#qh-app img[src=x]')")) === true, 'dialogs=' + dialogs.length);
  }
  // A2: prototype-key route ids crash the router (client-side DoS via crafted link)
  for (const h of ['#/quiz/__proto__', '#/quiz/constructor', '#/quiz/toString', '#/module/__proto__']) {
    await nav(h);
    const app = await ev("document.getElementById('qh-app').innerText.length");
    rec('A2 crafted link ' + h, errors.length > 0 || app === 0, errors[0] ? errors[0].split('\n')[0].slice(0, 70) : 'app text len ' + app);
  }
  // A3: tampered localStorage (progress + locale)
  const poison = {
    modules: { 'manual-testing': { status: '<img src=x onerror=alert(5)>' }, 'test-techniques': { status: 'constructor' }, 'testing-types': { status: '__proto__' } },
    quizzes: { 'manual-testing': { best: '<img src=x onerror=alert(6)>' }, 'test-techniques': { best: { a: 1 } }, final: { best: 1e999 } }
  };
  await nav('', "localStorage.setItem('qahub_progress_v1', " + JSON.stringify(JSON.stringify(poison)) + ")");
  await sleep(500);
  rec('A3 tampered progress -> script execution', dialogs.length > 0 || (await ev("!!document.querySelector('#qh-app img[src=x]')")) === true, 'dialogs=' + dialogs.length);
  const badgeText = await ev("[].map.call(document.querySelectorAll('.card .badge'),b=>b.className+':'+b.textContent).slice(0,3).join(' | ')");
  const stat = await ev("document.querySelector('.stat-row').innerText.replace(/\\n/g,' ')");
  rec('A3b tampered progress accepted verbatim (no validation)', /constructor/.test(badgeText) || /\[object|NaN|Infinity/.test(await ev("document.getElementById('qh-app').innerText")), badgeText.slice(0, 90));
  await ev("localStorage.clear()");
  await nav('', "localStorage.setItem('qahub_locale_v1','__proto__')");
  rec('A3c locale poisoning', errors.length > 0, 'errors=' + errors.length);
  await ev("localStorage.clear()");
  // A4: is there any CSP / injected inline script allowed? (probe by injecting at runtime)
  await nav('');
  const cspMeta = await ev("!!document.querySelector('meta[http-equiv=\"Content-Security-Policy\"]')");
  const injected = await ev("(function(){window.__pwn=0;var s=document.createElement('script');s.textContent='window.__pwn=1';document.head.appendChild(s);return window.__pwn})()");
  rec('A4 no CSP: injected inline script executes', injected === 1, 'cspMeta=' + cspMeta);
  const ext = await ev("(function(){var l=document.createElement('link');l.rel='stylesheet';l.href='https://example.invalid/x.css';document.head.appendChild(l);return 'attached'})()");
  // A5: third-party requests made by a plain page load
  const reqs = await ev("performance.getEntriesByType('resource').map(r=>new URL(r.name).host).filter((v,i,a)=>a.indexOf(v)===i && v.indexOf('localhost')<0 && v!=='example.invalid').join(',')");
  rec('A5 third-party hosts contacted on load', reqs.length > 0, reqs || 'none');
  }
  if (runs('inputs')) {
  // A7: the toolkit takes free text. Hostile input must stay text in every field, in the preview and in what is downloaded.
  await nav('#/toolkit');
  const payload = '<img src=x onerror=alert(7)><script>alert(8)</script>"\'`${alert(9)}';
  await ev("['tk-rec-id','tk-rec-title','tk-rec-impact','tk-rec-env','tk-rec-pre','tk-rec-steps','tk-rec-expected','tk-rec-actual','tk-rec-evidence','tk-rec-root','tk-rec-regression'].forEach(function(i){var e=document.getElementById(i);e.value=" + JSON.stringify(payload) + ";e.dispatchEvent(new Event('input',{bubbles:true}))})");
  await sleep(400);
  const injected7 = await ev("document.querySelectorAll('#qh-app img[src=x], #qh-app script').length");
  const asText = await ev("document.getElementById('tk-rec-md').textContent.indexOf('<img src=x onerror=alert(7)>')>=0");
  rec('A7 toolkit free text executes or is parsed as markup', dialogs.length > 0 || injected7 > 0 || asText !== true, 'dialogs=' + dialogs.length + ' injectedNodes=' + injected7 + ' shownAsText=' + asText);
  // A8: crafted toolkit routes and a poisoned locale must not execute either
  for (const h of ['#/toolkit/<img src=x onerror=alert(10)>', '#/toolkit?x="><img src=x onerror=alert(11)>']) {
    await nav(h);
    rec('A8 XSS via toolkit route ' + h.slice(0, 28), dialogs.length > 0 || (await ev("!!document.querySelector('#qh-app img[src=x]')")) === true, 'dialogs=' + dialogs.length);
  }
  // A9: the toolkit (clipboard, blob download, reference lists) must not contact anyone or trip the CSP
  await nav('#/toolkit');
  await ev("document.getElementById('tk-rec-copy').click(); document.getElementById('tk-cmd-copy').click();");
  await sleep(400);
  const reqs9 = await ev("performance.getEntriesByType('resource').map(r=>new URL(r.name).host).filter((v,i,a)=>a.indexOf(v)===i && v.indexOf('localhost')<0 && v!=='example.invalid').join(',')");
  rec('A9 third-party hosts contacted by the toolkit', reqs9.length > 0, reqs9 || 'none');
  // A10: the other places that take free text: course search and the Practice Lab
  await nav('#/search');
  const type = (id, v) => ev("(function(){var e=document.getElementById('" + id + "');e.value=" + JSON.stringify(v) + ";e.dispatchEvent(new Event('input',{bubbles:true}))})()");
  await type('qh-course-search', payload); await type('qh-course-search', '<img'); await type('qh-course-search', '&lt;'); await sleep(300);
  rec('A10 search query executes or is parsed as markup', dialogs.length > 0 || (await ev("document.querySelectorAll('#qh-search-out img, #qh-search-out script').length")) > 0, 'dialogs=' + dialogs.length);
  await nav('#/practice');
  for (const f of ['name', 'age', 'email', 'qty', 'promo']) await type('pl-bug-' + f, payload);
  await type('pl-bva-input', payload);
  await ev("document.querySelector('#pl-bug-form button').click();document.getElementById('pl-bug-report').click();document.querySelector('#pl-bva-form button').click()"); await sleep(300);
  rec('A10 practice input executes or is parsed as markup', dialogs.length > 0 || errors.length > 0 || (await ev("document.querySelectorAll('#qh-app img, #qh-app script').length")) > 0, 'dialogs=' + dialogs.length + ' errors=' + errors.length);
  // A11: crafted lesson links and poisoned values under the newer storage keys
  for (const h of ['#/module/technical-skills/<img src=x onerror=alert(12)>', '#/module/technical-skills/__proto__', '#/search/<img src=x onerror=alert(13)>', '#/practice/<img src=x onerror=alert(14)>']) {
    await nav(h);
    rec('A11 crafted link ' + h.slice(0, 34), dialogs.length > 0 || errors.length > 0 || (await ev("!!document.querySelector('#qh-app img[src=x]')")) === true, 'dialogs=' + dialogs.length + ' errors=' + errors.length);
  }
  await nav('#/practice', "localStorage.setItem('qahub_theme_v1','\"><img src=x onerror=alert(15)>');localStorage.setItem('qahub_progress_v1'," + JSON.stringify(JSON.stringify({ practice: { bugs: ['<img src=x onerror=alert(16)>', '__proto__', { a: 1 }, 'B1'] } })) + ")");
  rec('A11 poisoned theme and practice progress', dialogs.length > 0 || errors.length > 0 || (await ev("document.documentElement.hasAttribute('data-theme')+'|'+document.querySelectorAll('#pl-bug-list li').length")) !== 'false|1', 'dialogs=' + dialogs.length + ' errors=' + errors.length);
  await ev('localStorage.clear()');
  }
  // Anything in the app area that author-written lessons never contain: active elements, handlers, script or data links, unsafe attributes.
  const INTRUDERS = "[].filter.call(document.querySelectorAll('#qh-app *'),function(e){return /^(IMG|SCRIPT|SVG|MATH|IFRAME|OBJECT|EMBED|STYLE|LINK|BASE|META|FORM|TEMPLATE|NOSCRIPT|VIDEO|AUDIO)$/i.test(e.tagName)&&e.id!=='pl-bug-form'&&e.id!=='pl-bva-form'||[].some.call(e.attributes,function(a){return /^(on|srcdoc|formaction|xlink)/i.test(a.name)||(/^(href|src|action)$/i.test(a.name)&&!/^(#|https:\\/\\/)/i.test(a.value))})}).map(function(e){return e.outerHTML.slice(0,60)})";
  if (runs('payloads')) {
  // A12: brackets, quotes, comments, control and invisible characters, and the classic injection strings of other technologies.
  const HOSTILE = ['(', ')', '[', ']', '{', '}', '<', '>', '()[]{}<>', ')))]]]}}}>>>', '((((([[[[[{{{{{<<<<<', '"', "'", '\u0060', '\\', '\\\\"', '"\'\u0060\\', '„“”«»‹›', '|', '||', '&', '&&', ';', ';;', '#', '%', '%%%', '*', '+', '?', '^$', '$&', '$1$$', '-- ', '/*', '*/', '<!--', '-->', ']]>', '<![CDATA[',
    '\u0000', 'a\u0000b', '%00', '\r\n', '%0d%0aSet-Cookie: a=b', '\u2028\u2029', '\u200b\u200d\ufeff', '\u202egnp.exe', '\u2066a\u2069', 'а\u0301\u0301\u0301\u0301', '\u{1F469}\u200d\u{1F467}\u{1F1FA}\u{1F1E6}', '\ud800', '\udfff', 'раураl', 'İıſK', 'ß'.repeat(50),
    '{n}', '{m}{title}{q}', '$' + '{7*7}', '{{7*7}}', '<%= 7*7 %>', '#{7*7}', "' OR '1'='1' --", '"; DROP TABLE users; --', '1 UNION SELECT NULL', '; ls -la', '| whoami', '$(id)', '../../../../etc/passwd', '..\\..\\windows\\win.ini', 'file:///etc/passwd', '=cmd|calc!A1', '@SUM(1+1)', '{"$gt":""}', '<!DOCTYPE x [<!ENTITY a "b">]>', '*)(uid=*))(|(uid=*', '(a+)+$', 'a'.repeat(60) + '!', '[[:alpha:]]', '\\',
    'null', 'undefined', 'NaN', 'true', '-1', '0', '1e309', '99999999999999999999', '__proto__', 'constructor', 'prototype', 'toString', 'hasOwnProperty',
    '<script>alert(20)</script>', '<ScRiPt>alert(21)</sCrIpT>', '<<script>script>alert(22)<</script>/script>', '<img src=x onerror=alert(23)>', '"><img src=x onerror=alert(24)>', "'><svg onload=alert(25)>", '</textarea><img src=x onerror=alert(26)>', '</title><script>alert(27)</script>', '<svg><script>alert(28)</script></svg>', '<iframe srcdoc="<script>alert(29)</script>">', '<details open ontoggle=alert(30)>', '<input autofocus onfocus=alert(31)>', '" onfocus=alert(32) autofocus x="', "' onmouseover=alert(33) '", 'javascript:alert(34)', '&lt;img src=x onerror=alert(35)&gt;', '&#60;img src=x onerror=alert(36)&#62;', '\\u003cimg src=x onerror=alert(37)\\u003e', '%3Cimg%20src=x%20onerror=alert(38)%3E', '<math><mtext></mtext><mglyph><style><img src=x onerror=alert(39)>', '<base href=//evil.invalid>', '<meta http-equiv=refresh content=0;url=//evil.invalid>',
    'x'.repeat(100000), '<'.repeat(20000), '[('.repeat(10000)];
  const fill = "function fill(id,v){var e=document.getElementById(id);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}";
  const judge = async (name, body) => {   // body runs in the page once per string and returns a problem or nothing
    const t = Date.now(), r = await ev("(function(){" + fill + "var P=" + JSON.stringify(HOSTILE) + ",bad=[],slow=0;P.forEach(function(p){var t=performance.now();try{var x=(function(p){" + body + "})(p);if(x)bad.push(JSON.stringify(p).slice(0,40)+': '+x)}catch(e){bad.push(JSON.stringify(p).slice(0,40)+': '+e.message)}slow=Math.max(slow,performance.now()-t);var i=" + INTRUDERS + ";if(i.length)bad.push(JSON.stringify(p).slice(0,40)+': '+i[0])});return JSON.stringify({bad:bad,slow:Math.round(slow)})})()");
    await sleep(300);
    let d; try { d = JSON.parse(r); } catch (e) { d = { bad: [String(r)], slow: 0 }; }
    rec('A12 ' + HOSTILE.length + ' hostile strings in ' + name, d.bad.length > 0 || dialogs.length > 0 || errors.length > 0 || d.slow > 3000, 'problems=' + d.bad.length + ' dialogs=' + dialogs.length + ' errors=' + errors.length + ' slowest=' + d.slow + ' ms' + (d.bad.length ? ' ' + d.bad.slice(0, 3).join(' ; ') : ''));
  };
  await nav('#/search'); await judge('course search', "fill('qh-course-search',p);window.dispatchEvent(new Event('hashchange'));var e=document.getElementById('qh-course-search');if(!e||!document.getElementById('qh-search-out'))return 'page broke';if(e.value.length<Math.min(p.replace(/[\\r\\n]/g,'').length,50))return 'the query was cut when the page was drawn again'");
  await nav('#/glossary'); await judge('glossary search', "fill('qh-search',p);window.dispatchEvent(new Event('hashchange'));if(!document.getElementById('qh-filter')||!document.getElementById('qh-search'))return 'page broke'");
  await nav('#/practice'); await judge('the practice forms', "['name','age','email','qty','promo'].forEach(function(f){fill('pl-bug-'+f,p)});document.querySelector('#pl-bug-form button').click();var r=document.getElementById('pl-bug-report');if(r)r.click();fill('pl-bva-input',p);document.querySelector('#pl-bva-form button').click()");
  await nav('#/toolkit'); await judge('the record builder', "['id','title','impact','env','pre','steps','expected','actual','evidence','root','regression'].forEach(function(f){fill('tk-rec-'+f,p)});var m=document.getElementById('tk-rec-md');if(m.children.length)return 'markup in the preview';if(m.textContent.indexOf('## ')!==0)return 'broken record'");
  // Every string as a link too, raw and percent-encoded. The router reads location.hash on hashchange, so each one is rendered.
  await nav('#/home');
  const linkProblems = JSON.parse(await ev("(async function(){var P=" + JSON.stringify(HOSTILE.filter(p => p.length < 5000)) + ",bad=[];for(var r of ['','#/module/','#/quiz/','#/search/','#/module/automation-tools/'])for(var p of P){var v=p;try{v=encodeURIComponent(p)}catch(e){}for(var h of [p,v]){location.hash=(r||'#')+h;await new Promise(function(d){setTimeout(d,0)});var i=" + INTRUDERS + ";if(i.length)bad.push(r+p.slice(0,30)+': '+i[0]);if(document.getElementById('qh-app').innerText.length<20)bad.push(r+p.slice(0,30)+': blank page')}}return JSON.stringify(bad)})()", true));
  await sleep(300);
  rec('A13 the same strings as links (5 routes, raw and encoded)', linkProblems.length > 0 || dialogs.length > 0 || errors.length > 0, 'problems=' + linkProblems.length + ' dialogs=' + dialogs.length + ' errors=' + errors.length + (linkProblems.length ? ' ' + linkProblems.slice(0, 3).join(' ; ') : '') + (errors.length ? ' ' + errors[0].slice(0, 80) : ''));
  }
  if (runs('files')) {
  // A14: storage that is broken, huge or the wrong type must never stop the app from starting
  const junk = ['{', '}', '[[[[', '"', '', 'null', '[]', '0', '"text"', '{"modules":', '{"modules":[],"quizzes":"x","practice":{"bugs":{}}}', '{"__proto__":{"polluted":1},"constructor":{"prototype":{"polluted":1}}}', '['.repeat(50000), '{"modules":{"manual-testing":{"status":["completed"]}},"quizzes":{"final":{"best":"100"}}}'];
  const startProblems = [];
  for (const j of junk) {
    await nav('', "['qahub_progress_v1','qahub_locale_v1','qahub_theme_v1'].forEach(function(k){localStorage.setItem(k," + JSON.stringify(j) + ")})");
    if (errors.length || dialogs.length || (await ev("document.querySelectorAll('.path-stage').length===7 && ({}).polluted===undefined && document.querySelector('.stat-num').textContent.indexOf('0 /')===0")) !== true) startProblems.push(j.slice(0, 30) + ' ' + (errors[0] || '').slice(0, 60));
  }
  rec('A14 ' + junk.length + ' kinds of broken storage stop the app', startProblems.length > 0, startProblems.slice(0, 3).join(' ; ') || 'all started');
  // A15: hostile progress files, chosen through the real file input
  await nav('', 'localStorage.clear()');
  const dir = fs.mkdtempSync(require('path').join(sp, 'qahub-files-')), fileProblems = [];
  const offer = async (name, text) => {
    const f = require('path').join(dir, name); fs.writeFileSync(f, text); errors = []; dialogs = [];
    const o = (await send('Runtime.evaluate', { expression: "document.getElementById('qh-backup-file')" })).result.result.objectId;
    await send('DOM.setFileInputFiles', { objectId: o, files: [f] }); await sleep(300);
    return ev("document.getElementById('qh-backup-note').textContent+'|'+(localStorage.getItem('qahub_progress_v1')||'')");
  };
  const wrap = progress => JSON.stringify({ app: 'qa-learning-hub', version: 1, progress });
  const refused = { 'empty.json': '', 'text.json': 'hello', 'broken.json': '{"app":"qa-learning-hub","progress":{', 'null.json': 'null', 'list.json': '[]', 'other.json': '{"saved":[],"done":[],"known":[],"notes":""}', 'noapp.json': '{"progress":{"modules":{"manual-testing":{"status":"completed"}}}}',
    'inherited.json': '{"__proto__":{"app":"qa-learning-hub","progress":{"modules":{"manual-testing":{"status":"completed"}}}}}', 'notobject.json': '{"app":"qa-learning-hub","progress":[1]}', 'deep.json': '{"app":"qa-learning-hub","progress":' + '['.repeat(40000), 'huge.json': wrap({ modules: { 'manual-testing': { status: 'completed' } }, pad: 'x'.repeat(200000) }) };
  for (const n in refused) { const r = await offer(n, refused[n]); if (!r.startsWith("This file can't be loaded") || /completed/.test(r) || errors.length) fileProblems.push(n + ' ' + r.slice(0, 50)); }
  const poisoned = '{"app":"qa-learning-hub","version":"<img src=x onerror=alert(40)>","progress":{"__proto__":{"polluted":1},"modules":{"manual-testing":{"status":"<img src=x onerror=alert(41)>"},"<img src=x onerror=alert(42)>":{"status":"completed"},"ai-testing":{"status":"completed","extra":"<script>alert(43)</script>"}},"quizzes":{"final":{"best":1e999},"ai-testing":{"best":-5},"manual-testing":{"best":70}},"practice":{"bugs":["B1","B1","<img src=x onerror=alert(44)>"]}}}';
  const r15 = await offer('poisoned.json', poisoned);
  if (r15.split('|')[1] !== '{"modules":{"ai-testing":{"status":"completed"}},"quizzes":{"manual-testing":{"best":70}},"practice":{"bugs":["B1"]}}') fileProblems.push('poisoned.json stored ' + r15.slice(0, 200));
  if ((await ev('({}).polluted===undefined')) !== true || dialogs.length || errors.length || JSON.stringify(await ev(INTRUDERS)) !== '[]') fileProblems.push('poisoned.json had an effect');
  fs.rmSync(dir, { recursive: true });
  rec('A15 ' + (Object.keys(refused).length + 1) + ' hostile progress files are trusted', fileProblems.length > 0, fileProblems.slice(0, 3).join(' ; ') || 'refused or cleaned');
  // A16: known ways around HTML sanitizers, injected where a bad translation or edit would be
  const BYPASS = ['<a href="java\tscript:alert(50)">x</a>', '<a href=" javascript:alert(51)">x</a>', '<a href="&#106;avascript:alert(52)">x</a>', '<a href="JaVaScRiPt:alert(53)">x</a>', '<a href="data:text/html,<script>alert(54)</script>">x</a>', '<a href="vbscript:x">x</a>', '<a href="//evil.invalid">x</a>', '<a href="https:evil.invalid">x</a>', '<a href="\\\\evil.invalid">x</a>', '<a href="#/home" target="_top" ping="https://evil.invalid">x</a>',
    '<svg><a xlink:href="javascript:alert(55)"><text>x</text></a></svg>', '<math><mtext><table><mglyph><style><!--</style><img title="--&gt;&lt;img src=x onerror=alert(56)&gt;">', '<svg></p><style><a id="</style><img src=x onerror=alert(57)>">', '<noscript><p title="</noscript><img src=x onerror=alert(58)>">', '<template><img src=x onerror=alert(59)></template>', '<form><math><mtext></form><form><mglyph><style></math><img src=x onerror=alert(60)>',
    '<p id="qh-app" name="qh-app" class="btn modal">x</p>', '<code><img src=x onerror=alert(61)></code>', '<p onclick=alert(62) STYLE="position:fixed" data-x=1 contenteditable>x</p>', '<table background="javascript:alert(63)"><tr><td background="x" onmouseenter=alert(64)>x</td></tr></table>', '<img src="x:x" onerror="alert(65)"/><p/onclick=alert(66)>x</p>', '<iframe src="javascript:alert(67)"></iframe>', '<object data="data:text/html,x"></object><embed src="x">', '<div><!--<img src="--><img src=x onerror=alert(68)>"></div>', '<style>@import "//evil.invalid/x.css";</style><link rel=stylesheet href=//evil.invalid>', '<base href="//evil.invalid/"><meta http-equiv="refresh" content="0;url=//evil.invalid">', '<custom-tag onfocus=alert(69) tabindex=1 autofocus>x</custom-tag>'];
  await send('Page.addScriptToEvaluateOnNewDocument', { source: "Object.defineProperty(window,'QAHUB_MODULES',{configurable:true,set:function(v){" + JSON.stringify(BYPASS) + ".forEach(function(b,i){v[0].lessons[i%v[0].lessons.length].body+='<p>marker'+i+'</p>'+b});this._m=v},get:function(){return this._m}})" });
  await nav('#/module/manual-testing');
  // data-label is allowed only where app.js puts it after sanitizing: on a cell, holding the name of its own column.
  const d16 = JSON.parse(await ev("JSON.stringify({bad:" + INTRUDERS + ",attrs:[].filter.call(document.querySelectorAll('.lesson *'),function(e){return [].some.call(e.attributes,function(a){return !/^(class|href|target|rel|tabindex|role|aria-label|scope)$/.test(a.name) && !(a.name==='data-label' && e.tagName==='TD' && a.value===(e.closest('table').querySelectorAll('thead th')[e.cellIndex]||{textContent:''}).textContent.trim())})}).map(function(e){return e.outerHTML.slice(0,70)}),seen:(document.getElementById('qh-app').textContent.match(/marker\\d+/g)||[]).length,apps:document.querySelectorAll('#qh-app').length})"));
  rec('A16 ' + BYPASS.length + ' sanitizer bypass attempts in lesson text', d16.bad.length > 0 || d16.attrs.length > 0 || d16.apps !== 1 || dialogs.length > 0 || errors.length > 0 || d16.seen < BYPASS.length - 6, 'left=' + d16.bad.concat(d16.attrs).slice(0, 2).join(' ; ') + ' dialogs=' + dialogs.length + ' rendered=' + d16.seen);
  }
  // A6: framing
  out.push('residual    A6 can be framed (clickjacking): meta CSP cannot set frame-ancestors; needs host headers, see _headers');
  console.log(out.join('\n'));
  console.log('CSP console messages:', csp.length);
  ws.close(); proc.kill(); process.exit(out.some(l => /^(VULNERABLE|FAIL)/.test(l)) ? 1 : 0);
})().catch(e => { console.error('HARNESS ERROR', e); proc.kill(); process.exit(1); });
