// Check 1: every JavaScript file parses. No browser needed.
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const root = path.resolve(__dirname, '..');
const files = ['.', 'data', 'data/locales', 'tests', 'tools'].flatMap(d => fs.readdirSync(path.join(root, d)).filter(f => f.endsWith('.js')).map(f => path.join(d, f)));
let bad = 0;
files.forEach(f => {
  const r = spawnSync(process.execPath, ['--check', path.join(root, f)], { encoding: 'utf8' });
  if (r.status) { bad++; console.log('FAIL ' + f + '\n' + r.stderr); } else console.log('PASS ' + f);
});
process.exit(bad ? 1 : 0);
