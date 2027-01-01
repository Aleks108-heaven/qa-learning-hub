// Optional: the main user journeys in Firefox and WebKit (Safari's engine). Not one of the seven checks, because it needs
// Playwright, and this project installs nothing. Point PLAYWRIGHT at any existing playwright-core folder:
//   PLAYWRIGHT=/path/to/node_modules/playwright-core node tests/cross-browser.js [firefox] [webkit]
// It starts its own server; the engines run side by side. Exits non-zero on any FAIL.
const path = require('path'), fs = require('fs'), { spawn } = require('child_process');
if (!process.env.PLAYWRIGHT) { console.error('Set PLAYWRIGHT to a playwright-core folder (see the comment at the top of this file).'); process.exit(2); }
const pw = require(path.resolve(process.env.PLAYWRIGHT));
const engines = process.argv.slice(2).length ? process.argv.slice(2) : ['firefox', 'webkit'];
const ROUTES = ['#/home', '#/search', '#/practice', '#/toolkit', '#/glossary', '#/quizzes'];

async function run(name, base) {
  const out = [], check = (n, ok, extra) => out.push((ok ? 'PASS ' : 'FAIL ') + name + ': ' + n + (extra && !ok ? '  [' + extra + ']' : ''));
  const browser = await pw[name].launch();
  try {
    const problems = [];
    const open = async (width, height, locale) => {   // a separate context has its own storage, so the parts below can run at once
      const ctx = await browser.newContext({ viewport: { width, height }, acceptDownloads: true });
      const page = await ctx.newPage();
      page.setDefaultTimeout(8000);
      page.on('pageerror', e => problems.push('exception: ' + e.message));
      // status 2152398850 is NS_BINDING_ABORTED: Firefox logs it when the sweep leaves a page before its fonts have arrived
      page.on('console', m => { if (m.type() === 'error' && !/status=2152398850/.test(m.text())) problems.push('console: ' + m.text()); });
      page.on('request', r => { if (!r.url().startsWith(new URL(base).origin) && !/^(blob|data):/.test(r.url())) problems.push('external: ' + r.url()); });
      const go = async h => { await page.goto(base + '?r=' + Math.random() + h); await page.waitForSelector('#qh-app h1, #qh-app h2', { state: 'attached' }); };
      await go('#/home');
      if (locale) { await page.evaluate(l => localStorage.setItem('qahub_locale_v1', l), locale); await go('#/home'); }
      return { page, go };
    };
    const sweep = async (width, height, locale) => {
      const { page, go } = await open(width, height, locale), broken = [];
      const modules = await page.$$eval('#qh-app a[href^="#/module/"]:not(.btn)', a => a.map(x => x.getAttribute('href')));
      const pages = ROUTES.concat(modules);
      for (const h of pages) { await go(h); if (await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)) broken.push(h); }
      const h1 = await page.evaluate(() => document.documentElement.lang);
      check('all ' + pages.length + ' pages fit ' + width + ' px (' + locale + ')', modules.length === 15 && h1 === locale && !broken.length, h1 + ' ' + broken.join(' '));
      if (width < 600) {
        await page.click('#qh-menu-btn');
        check('mobile menu opens', (await page.getAttribute('#qh-menu-btn', 'aria-expanded')) === 'true' && await page.isVisible('#qh-sidebar-inner'));
      }
    };
    const journey = async () => {
    const { page, go } = await open(1280, 900);
    const bg = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    await go('#/home');
    await page.selectOption('#qh-theme-select', 'light'); const light = await bg();
    await page.selectOption('#qh-theme-select', 'dark'); const dark = await bg();
    await page.reload(); await page.waitForSelector('#qh-app h1');
    check('light and dark themes differ and the choice survives a reload', light !== dark && (await bg()) === dark, light + ' / ' + dark);
    const fonts = await page.evaluate(async () => { await document.fonts.ready; return [...document.fonts].filter(f => f.status === 'loaded').length; });
    check('self-hosted fonts load', fonts > 0);

    await page.keyboard.press('Control+k');
    await page.waitForFunction(() => document.activeElement && document.activeElement.id === 'qh-course-search');
    await page.keyboard.type('smoke');
    await page.locator('#qh-search-out a[href^="#/module/"]').first().click();
    await page.waitForSelector('.lesson');
    check('Ctrl+K, typing and opening a result lead to a lesson', /#\/module\/[a-z-]+\/\d+/.test(page.url()), page.url());

    await go('#/quiz/testing-types');
    let steps = 0;
    while (!(await page.$('#qh-result-h')) && steps++ < 40) { await page.locator('#qh-opts label, #qh-opts .opt').first().click(); await page.click('#qh-check'); await page.click('#qh-next'); }
    check('a whole quiz can be taken with the mouse', steps === 14 && !!(await page.$('#qh-result-h')), steps + ' questions');

    await go('#/practice');
    await page.fill('#pl-bug-age', '18'); await page.click('#pl-bug-form button'); await page.click('#pl-bug-report');
    check('bug hunt: a planted defect is confirmed', /1 of 8/.test(await page.textContent('#pl-bug-count')));

    await go('#/toolkit');
    const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#tk-rec-download')]);
    check('toolkit: the defect record downloads under the CSP', fs.statSync(await dl.path()).size > 100);
    await page.click('#tk-rec-copy');
    await page.waitForFunction(() => document.getElementById('tk-rec-status-msg').textContent.length > 0);
    check('toolkit: copy gives feedback', true);

    await page.selectOption('#qh-lang-select', 'uk'); await go('#/practice');
    check('language switch: Ukrainian after a reload', (await page.textContent('#qh-app h1')) === 'Лабораторія практики');
    };
    await Promise.all([sweep(1280, 900, 'en'), sweep(360, 740, 'uk'), journey()].map(p => p.catch(e => check('completed', false, e.message.split('\n').slice(0, 3).join(' ')))));
    check('no exceptions, console errors or third-party requests', !problems.length, [...new Set(problems)].slice(0, 5).join(' | '));
  } finally { await browser.close(); }
  return out;
}
(async () => {
  const server = spawn(process.execPath, [path.join(__dirname, 'serve.js')], { env: { ...process.env, PORT: '0' } });
  const port = await new Promise(r => server.stdout.on('data', d => { const m = /localhost:(\d+)/.exec(d); if (m) r(m[1]); }));
  const all = (await Promise.all(engines.map(n => run(n, 'http://localhost:' + port + '/index.html').catch(e => ['FAIL ' + n + ': could not start  [' + e.message.split('\n')[0] + ']'])))).flat();
  server.kill();
  console.log(all.join('\n'));
  process.exit(all.some(l => l.startsWith('FAIL')) ? 1 : 0);
})();
