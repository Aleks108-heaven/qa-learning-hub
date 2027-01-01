// Runs the project's seven checks at the same time, then makes one build if all of them pass.
//   node tools/verify.js             seven checks + dist/
//   node tools/verify.js --no-build  checks only
// A check may list independent parts; they run side by side and count as one check.
// The browser checks share one static server started here on a free port; each drives its own headless browser and profile.
const { spawn } = require('child_process'), path = require('path');
const root = path.resolve(__dirname, '..');
const CHECKS = [
  ['1 syntax', 'tests/syntax.js'], ['2 assets & CSP', 'tests/assets.js'], ['3 content & locales', 'tests/content.js'],
  ['4 security attacks', 'tests/attack.js', ['core', 'inputs', 'payloads', 'files']], ['5 sanitizer & CSP', 'tests/sanitizer-csp.js', ['en,uk', 'pl,es', 'it,de']], ['6 UI behaviour', 'tests/ui.js'], ['7 accessibility', 'tests/a11y.js', ['pages', 'locales']]
];
function run(file, args, env) {
  return new Promise(resolve => {
    const t = Date.now(), p = spawn(process.execPath, [path.join(root, file), ...args], { cwd: root, env: { ...process.env, ...env } });
    let out = '';
    p.stdout.on('data', d => out += d); p.stderr.on('data', d => out += d);
    const timer = setTimeout(() => { out += '\nTIMEOUT after 180 s'; p.kill(); }, 180000);
    p.on('close', code => { clearTimeout(timer); resolve({ code, out, s: ((Date.now() - t) / 1000).toFixed(1) }); });
  });
}
(async () => {
  const server = spawn(process.execPath, [path.join(root, 'tests/serve.js')], { env: { ...process.env, PORT: '0' } });
  const port = await new Promise((res, rej) => { server.stdout.on('data', d => { const m = /localhost:(\d+)/.exec(d); if (m) res(m[1]); }); server.on('exit', () => rej(new Error('the test server did not start'))); });
  const env = { BASE_URL: 'http://localhost:' + port + '/index.html' };
  const results = await Promise.all(CHECKS.map(async ([name, file, parts]) => {
    const rs = await Promise.all(parts ? parts.map(p => run(file, [p], env)) : [run(file, [], env)]);
    const r = { code: rs.find(x => x.code !== 0) ? 1 : 0, out: rs.map(x => x.out).join('\n'), s: rs.reduce((m, x) => Math.max(m, +x.s), 0).toFixed(1) };
    const passed = (r.out.match(/^(PASS|held) /gm) || []).length;
    console.log((r.code === 0 ? 'PASS  ' : 'FAIL  ') + name.padEnd(22) + String(passed).padStart(4) + ' assertions  ' + r.s + ' s');
    if (r.code !== 0) console.log(r.out.split('\n').filter(l => !/^(PASS|held) /.test(l)).join('\n').trim());
    return r.code === 0;
  }));
  server.kill();
  const ok = results.filter(Boolean).length;
  console.log('\n' + ok + ' of ' + CHECKS.length + ' checks passed');
  if (ok !== CHECKS.length) { console.log('No build was made.'); process.exit(1); }
  if (process.argv.includes('--no-build')) return;
  const b = await run('tools/build.js', []);
  console.log(b.out.trim());
  process.exit(b.code);
})().catch(e => { console.error(e.message); process.exit(1); });
