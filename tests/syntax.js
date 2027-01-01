// Check 1: every JavaScript file parses. No browser needed. Files are compiled, never run, in this one process, which takes milliseconds.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.resolve(__dirname, '..');
const files = ['.', 'data', 'data/locales', 'tests', 'tools'].flatMap(d => fs.readdirSync(path.join(root, d)).filter(f => f.endsWith('.js')).map(f => path.join(d, f)));
let bad = 0;
files.forEach(f => {
  try { vm.compileFunction(fs.readFileSync(path.join(root, f), 'utf8'), ['exports', 'require', 'module', '__filename', '__dirname'], { filename: f }); console.log('PASS ' + f); }
  catch (e) { bad++; console.log('FAIL ' + f + '\n' + String(e.stack).split('\n').slice(0, 5).join('\n')); }
});
process.exit(bad ? 1 : 0);
