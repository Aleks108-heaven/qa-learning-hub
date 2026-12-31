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
const sp = os.tmpdir(), part = process.argv[2] || 'all', port = part === 'inputs' ? '9337' : '9334', base = process.env.BASE_URL || 'http://localhost:8766/index.html';
const proc = spawn(edge, ['--headless=new', ...(process.env.NO_SANDBOX ? ['--no-sandbox'] : []), '--disable-gpu', '--remote-debugging-port=' + port, '--user-data-dir=' + require('path').join(sp, 'qahub-test-profile-' + port), '--window-size=1280,900', 'about:blank'], { stdio: 'ignore' });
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
  const ev = async expr => { const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true }); return r.result.exceptionDetails ? 'EXC: ' + r.result.exceptionDetails.text : r.result.result.value; };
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

  // Two independent halves: "core" (routes, storage, CSP) and "inputs" (free text, newer pages). tools/verify.js runs them side by side; no argument runs both.
  if (part !== 'inputs') {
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
  if (part !== 'core') {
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
  // A6: framing
  out.push('residual    A6 can be framed (clickjacking): meta CSP cannot set frame-ancestors; needs host headers, see _headers');
  console.log(out.join('\n'));
  console.log('CSP console messages:', csp.length);
  ws.close(); proc.kill(); process.exit(out.some(l => /^(VULNERABLE|FAIL)/.test(l)) ? 1 : 0);
})().catch(e => { console.error('HARNESS ERROR', e); proc.kill(); process.exit(1); });
