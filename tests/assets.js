// Check 2: every referenced file exists, and the Content-Security-Policy has not been weakened. No browser needed.
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const results = [], check = (name, ok, extra) => results.push((ok ? 'PASS ' : 'FAIL ') + name + (extra ? '  [' + extra + ']' : ''));
const html = read('index.html');
const refs = [...html.matchAll(/(?:src|href)="([^"#:]+)"/g)].map(m => m[1]).concat(['fonts.css', 'styles.css'].flatMap(f => [...read(f).matchAll(/url\(["']?([^"')]+)/g)].map(m => m[1])));
const missing = refs.filter(r => !fs.existsSync(path.join(root, r)));
check('every referenced script, style, font and icon exists', refs.length > 20 && !missing.length, missing.join(', ') || refs.length + ' references');
const csp = (/Content-Security-Policy" content="([^"]*)"/.exec(html) || [])[1] || '';
check("CSP starts from default-src 'none'", csp.startsWith("default-src 'none'"));
check('CSP has no unsafe-inline, unsafe-eval, wildcard or third-party host', !!csp && !/unsafe-inline|unsafe-eval|https?:|\*/.test(csp));
const header = (/Content-Security-Policy: (.*)/.exec(read('_headers')) || [])[1] || '';
check('_headers carries the same policy plus frame-ancestors', header.trim() === csp + "; frame-ancestors 'none'");
check('no inline script, inline style or event handler in index.html', !/<script(?![^>]*src=)|<style|\sstyle=|\son\w+=/i.test(html));
check('app code makes no network calls and uses no eval', !/\b(fetch|XMLHttpRequest|sendBeacon|WebSocket|eval)\s*\(|new Function/.test(['app.js', 'theme.js', 'practice.js'].map(read).join('\n')));
check('every published script is loaded by index.html', ['theme.js', 'practice.js', 'app.js'].every(f => html.includes('src="' + f + '"')));
console.log(results.join('\n'));
process.exit(results.some(l => l.startsWith('FAIL')) ? 1 : 0);
