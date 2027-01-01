// Check 7: accessibility on every page, in both themes, at 320 px and 1280 px, plus narrow-screen layout in all six languages.
// Automated rules find only part of the problems; keyboard flow is covered in ui.js, and a real screen reader still needs a person.
const { spawn } = require('child_process');
const http = require('http'), fs = require('fs'), os = require('os'), path = require('path');
const browser = process.env.BROWSER || [
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe', 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].find(p => fs.existsSync(p));
if (!browser) { console.error('No browser found. Set BROWSER=/path/to/chrome-or-edge'); process.exit(2); }
// The argument "pages" or "locales" runs one half only, so that tools/verify.js can run both side by side.
const part = process.argv[2] || 'all';
if (!['all', 'pages', 'locales'].includes(part)) { console.error('Unknown part ' + part); process.exit(2); }
const port = part === 'locales' ? '9346' : '9336', base = process.env.BASE_URL || 'http://localhost:8766/index.html';
const proc = spawn(browser, ['--headless=new', ...(process.env.NO_SANDBOX ? ['--no-sandbox'] : []), '--disable-gpu', '--remote-debugging-port=' + port, '--user-data-dir=' + path.join(os.tmpdir(), 'qahub-test-profile-' + port), 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const getJson = url => new Promise((res, rej) => http.get(url, r => { let d = ''; r.on('data', c => d += c); r.on('end', () => res(JSON.parse(d))); }).on('error', rej));

// Runs in the page: returns a list of problems on the current route.
function audit() {
  const bad = [], tag = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : e.className ? '.' + String(e.className).split(' ')[0] : '') + ' "' + (e.textContent || '').trim().slice(0, 24) + '"';
  const shown = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && !e.closest('.sr-only, .skip-link'); };
  const rgb = c => { const m = c.match(/[\d.]+/g).map(Number); return m.length > 3 ? m : [m[0], m[1], m[2], 1]; };
  const lum = c => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const bgOf = e => { for (let n = e; n; n = n.parentElement) { const c = rgb(getComputedStyle(n).backgroundColor); if (c[3] === 1) return c; } return [255, 255, 255, 1]; };
  let low = 99;
  document.querySelectorAll('body *').forEach(e => {
    if (![].some.call(e.childNodes, n => n.nodeType === 3 && n.textContent.trim()) || !shown(e) || e.closest(':disabled') || e.tagName === 'OPTION') return;
    const s = getComputedStyle(e), px = parseFloat(s.fontSize), need = px >= 24 || (px >= 18.66 && +s.fontWeight >= 700) ? 3 : 4.5, c = ratio(rgb(s.color), bgOf(e));
    low = Math.min(low, c); if (c < need) bad.push('contrast ' + c.toFixed(2) + ' ' + tag(e));
  });
  document.querySelectorAll('input[type=text], input[type=search], select, textarea').forEach(e => { if (shown(e)) { const c = ratio(rgb(getComputedStyle(e).borderTopColor), bgOf(e.parentElement)); if (c < 3) bad.push('control border ' + c.toFixed(2) + ' ' + tag(e)); } });
  const h1 = document.querySelectorAll('h1').length, quiz = location.hash.indexOf('#/quiz/') === 0;
  if (h1 !== 1 && !quiz) bad.push(h1 + ' h1 headings');
  let last = 0; document.querySelectorAll('#qh-app h1,#qh-app h2,#qh-app h3,#qh-app h4,#qh-app h5,#qh-app h6').forEach(h => { const l = +h.tagName[1]; if (last && l > last + 1) bad.push('heading jump h' + last + ' > ' + tag(h)); last = l; if (!h.textContent.trim()) bad.push('empty heading'); });
  const ids = {}; document.querySelectorAll('[id]').forEach(e => { if (ids[e.id]) bad.push('duplicate id ' + e.id); ids[e.id] = 1; });
  document.querySelectorAll('a[href], button, input, select, textarea, summary').forEach(e => {
    if (!shown(e)) return;
    const name = e.getAttribute('aria-label') || (e.labels && e.labels.length ? e.labels[0].textContent : '') || (e.tagName === 'SELECT' || e.tagName === 'INPUT' ? '' : e.textContent);
    if (!name.trim()) bad.push('no accessible name ' + tag(e));
    const r = e.getBoundingClientRect(), inText = e.tagName === 'A' && e.closest('p, li, td, .crumb');   // WCAG 2.5.8 exempts links in text and native radios inside a label
    if (!inText && !(e.type === 'radio' || e.type === 'checkbox') && (r.height < 24 || r.width < 24)) bad.push('small target ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' ' + tag(e));
  });
  ['aria-labelledby', 'aria-describedby', 'aria-controls'].forEach(a => document.querySelectorAll('[' + a + ']').forEach(e => e.getAttribute(a).split(' ').forEach(id => { if (!document.getElementById(id)) bad.push(a + ' points to missing #' + id); })));
  if (document.documentElement.scrollWidth > innerWidth) bad.push('scrolls sideways: ' + document.documentElement.scrollWidth + ' > ' + innerWidth);
  return { bad, low, n: document.querySelectorAll('body *').length };
}
(async () => {
  let targets;
  for (let i = 0; i < 80; i++) { try { targets = await getJson('http://127.0.0.1:' + port + '/json'); if (targets.some(t => t.type === 'page')) break; } catch (e) {} await sleep(150); }
  const ws = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  let id = 0; const pending = {}, errors = [];
  ws.onmessage = m => { const d = JSON.parse(m.data); if (pending[d.id]) { pending[d.id](d); delete pending[d.id]; } if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.exception.description); };
  const send = (method, params) => new Promise(r => { const i = ++id; pending[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async e => { const r = await send('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true }); if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.exception.description); return r.result.result.value; };
  await send('Runtime.enable'); await send('Page.enable');
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });   // no half-finished colour transitions while measuring
  const size = w => send('Emulation.setDeviceMetricsOverride', { width: w, height: 900, deviceScaleFactor: 1, mobile: w < 600 });
  let loads = 0;
  const load = async () => { await send('Page.navigate', { url: base + '?a=' + (++loads) }); for (let i = 0; i < 100; i++) { await sleep(50); if (await ev("document.readyState==='complete' && location.search==='?a=" + loads + "' && !!document.querySelector('#qh-app h1')")) return; } throw new Error('page did not load'); };
  // Changes the route and waits for the app to render it.
  const go = r => ev("new Promise(function(d){if(location.hash===" + JSON.stringify(r) + ")return d();addEventListener('hashchange',function(){requestAnimationFrame(function(){setTimeout(d,0)})},{once:true});location.hash=" + JSON.stringify(r) + "})");
  await size(1280); await load();
  const mods = await ev('window.QAHUB_MODULES.map(function(m){return m.id})');
  const routes = ['#/home', '#/practice', '#/quiz', '#/glossary', '#/toolkit', '#/search', '#/quiz/final'].concat(mods.map(m => '#/module/' + m));
  const results = [], check = (name, ok, extra) => results.push((ok ? 'PASS ' : 'FAIL ') + name + (extra ? '  [' + extra + ']' : ''));
  // Puts the interactive pages into their "answered" state, where the extra colours appear.
  const interact = "(function(){var q=document.querySelector('#qh-opts input');if(q){q.click();document.getElementById('qh-check').click()}var f=document.querySelector('#pl-bug-form button');if(f){document.getElementById('pl-bug-age').value='18';f.click();document.getElementById('pl-bug-report').click();document.querySelector('#pl-sc-opts button').click()}var s=document.getElementById('qh-course-search');if(s){s.value='test';s.dispatchEvent(new Event('input',{bubbles:true}))}})()";
  if (part !== 'locales') for (const theme of ['light', 'dark']) for (const w of [1280, 320]) {
    await size(w); await ev("localStorage.clear();localStorage.setItem('qahub_theme_v1','" + theme + "')"); await load();
    let low = 99, checked = 0; const bad = [];
    for (const r of routes) { await go(r); await ev(interact); const a = await ev('(' + audit + ')()'); low = Math.min(low, a.low); checked += a.n; a.bad.forEach(b => bad.push(r + ' ' + b)); }
    check(theme + ', ' + w + ' px: names, headings, ids, contrast, target size, no sideways scroll on ' + routes.length + ' pages', bad.length === 0, bad.length ? bad.length + ' problems: ' + bad.slice(0, 8).join(' | ') : checked + ' elements, lowest text contrast ' + low.toFixed(2));
  }
  // Lists every option that needs more room than its dropdown has: the closed field would cut it off and the open list would stick out.
  const tooWide = "document.fonts.ready.then(function(){var o=[];document.querySelectorAll('#qh-app select').forEach(function(e){if(!e.offsetParent)return;var c=e.cloneNode(false);c.removeAttribute('id');c.style.cssText='width:auto;min-width:0;max-width:none;position:absolute';e.parentNode.appendChild(c);[].forEach.call(e.options,function(x){c.textContent='';c.appendChild(x.cloneNode(true));var d=Math.ceil(c.offsetWidth-e.offsetWidth);if(d>0)o.push(e.id+' +'+d+'px '+x.textContent)});c.remove()});return o})";
  const hiddenCells = "[].filter.call(document.querySelectorAll('.table-wrap'),function(w){return w.scrollWidth>w.clientWidth}).map(function(w){return location.hash+' '+w.textContent.trim().slice(0,24)+' +'+(w.scrollWidth-w.clientWidth)+'px'})";
  if (part !== 'pages') for (const code of ['en', 'uk', 'pl', 'es', 'it', 'de']) {
    await size(320); await ev("localStorage.clear();localStorage.setItem('qahub_locale_v1','" + code + "')"); await load();
    const wide = [], cut = [], tables = [];
    for (const r of routes) { await go(r); await ev(interact); const o = await ev("document.documentElement.scrollWidth-innerWidth"); if (o > 0) wide.push(r + ' +' + o + 'px'); cut.push(...await ev(tooWide)); tables.push(...await ev(hiddenCells)); }
    check(code + ', 320 px: no page scrolls sideways', wide.length === 0, wide.join(' | '));
    check(code + ', 320 px: every dropdown option fits its field', cut.length === 0, cut.join(' | '));
    check(code + ', 320 px: every table shows all its columns without sideways scrolling', tables.length === 0, tables.join(' | '));
    const mid = [];   // tablets and narrow windows
    for (const w of [641, 900]) { await size(w); for (const m of mods) { await go('#/module/' + m); mid.push(...(await ev(hiddenCells)).map(x => w + ' px ' + x)); } }
    await size(320); await go('#/home');
    check(code + ', 641 and 900 px: every table shows all its columns', mid.length === 0, mid.join(' | '));
    const head = await ev("[document.getElementById('qh-sidebar').getBoundingClientRect().height, parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h'))]");
    check(code + ', 320 px: the sticky header is no taller than the space kept for it', head[0] <= head[1], head.join(' vs '));
  }
  check('no JavaScript errors on any page', errors.length === 0, errors.slice(0, 2).join(' | '));
  console.log(results.join('\n'));
  ws.close(); proc.kill();
  process.exit(results.some(l => l.startsWith('FAIL')) ? 1 : 0);
})().catch(e => { console.error('HARNESS ERROR', e); proc.kill(); process.exit(1); });
