// Packages the site for static hosting: node tools/build.js [outDir]   (default: dist/, git-ignored)
// Copies only the files a visitor needs, then proves the copy is complete: every local file referenced by index.html
// and the stylesheets must exist in the output. The source also runs unbuilt; this step exists so a deploy never ships tests or notes.
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
const out = path.resolve(process.argv[2] || path.join(root, 'dist'));
const SITE_FILES = ['index.html', 'styles.css', 'fonts.css', 'theme.js', 'practice.js', 'app.js', 'favicon.svg', '_headers', 'fonts', 'data'];
const MARKER = '.qahub-build';

function fail(msg) { console.error('build: ' + msg); process.exit(1); }
if (out === root || root.startsWith(out + path.sep)) fail('the output folder must not be the project folder or a parent of it');
// Only a folder made by this script (or an empty one) is cleared, so a mistyped path can't delete someone's files.
if (fs.existsSync(out) && fs.readdirSync(out).length) {
  if (!fs.existsSync(path.join(out, MARKER))) fail(out + ' is not empty and was not created by this script');
  fs.rmSync(out, { recursive: true });
}
fs.mkdirSync(out, { recursive: true });
SITE_FILES.forEach(f => {
  if (!fs.existsSync(path.join(root, f))) fail('missing source file ' + f);
  fs.cpSync(path.join(root, f), path.join(out, f), { recursive: true });
});
fs.writeFileSync(path.join(out, MARKER), 'Created by tools/build.js. The folder is replaced on every build.\n');

const refs = [];
fs.readFileSync(path.join(out, 'index.html'), 'utf8').replace(/(?:src|href)="([^"#:]+)"/g, (_, r) => refs.push(r));
['styles.css', 'fonts.css'].forEach(f => fs.readFileSync(path.join(out, f), 'utf8').replace(/url\(["']?([^"')]+)["']?\)/g, (_, r) => { if (!/^data:/.test(r)) refs.push(r); }));
const missing = refs.filter(r => !fs.existsSync(path.join(out, r)));
if (missing.length) fail('referenced but not in the build: ' + missing.join(', '));

let files = 0, bytes = 0;
(function walk(d) { fs.readdirSync(d, { withFileTypes: true }).forEach(e => { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else { files++; bytes += fs.statSync(p).size; } }); })(out);
console.log('built ' + out + ': ' + files + ' files, ' + (bytes / 1048576).toFixed(1) + ' MB, ' + refs.length + ' references checked');
