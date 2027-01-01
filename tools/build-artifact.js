// Builds a copy of the app that works inside the Claude artifact host, which differs from a normal static site:
//   - the host wraps the page in its own <!doctype>/<head>/<body> skeleton and enforces its own CSP
//     (so the page is published as a fragment, with no meta CSP of its own);
//   - only Google Fonts may supply fonts, so the self-hosted fonts.css is replaced by the Google link;
//   - the viewer's light/dark toggle sets data-theme, which styles.css and theme.js already honour;
//   - the skeleton sets `body{font:14px system}`, which would override the app's font, so it is restored;
//   - its frame blocks downloads, so the record builder keeps only its Copy button and the progress backup is hidden;
//   - it reloads open pages when a new version is published, so host.js puts the page and the typed text back.
// Usage: node tools/build-artifact.js [outDir]      (default: dist-artifact/, git-ignored)
// Output: page.html (fragment to publish), index.html (same page wrapped in an emulated skeleton, for local testing),
//         styles.css, theme.js, practice.js, app.js, host.js, data/ (the files the page references).
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
const out = path.resolve(process.argv[2] || path.join(root, 'dist-artifact'));
fs.mkdirSync(out, { recursive: true });

function must(cond, msg) { if (!cond) { console.error('build-artifact: ' + msg); process.exit(1); } }
function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  fs.readdirSync(src, { withFileTypes: true }).forEach(e => {
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    e.isDirectory() ? copyDir(s, d) : fs.copyFileSync(s, d);
  });
}

// ---- styles.css: safe-area header, host body font (its colours already follow the host's data-theme)
let css = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');
must(css.includes(':root[data-theme="dark"]{color-scheme:dark;}'), 'styles.css no longer follows data-theme');
const sticky = 'position:sticky; top:0; height:auto;';
must(css.includes(sticky), 'could not find the mobile sticky header rule in styles.css');
css = css.replace(sticky, 'position:sticky; top:env(safe-area-inset-top,0px); height:auto;');
css += '\n/* Artifact host: its skeleton sets body{font:14px system}; restore the app font and size. */\nbody{font-family:var(--font-body); font-size:1rem;}\n/* The frame blocks downloads; Copy does the same job. */\n#tk-rec-download, #qh-backup{display:none;}\n';
fs.writeFileSync(path.join(out, 'styles.css'), css);

// ---- page fragment: title, Google Fonts (the only allowed font host), stylesheet, then the body markup
const src = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const body = src.match(/<body>([\s\S]*)<\/body>/);
must(body, 'could not find <body> in index.html');
const fonts = 'https://fonts.googleapis.com/css2?family=Fraunces:wght@500;600;700&family=Source+Serif+4:wght@600' +
  '&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400;1,600&family=IBM+Plex+Mono:wght@400;500&display=swap';
const about = 'An interactive software testing course in six languages: 15 modules of lessons, quizzes, a final exam, a glossary with search, and a QA toolkit. ' +
  'In the Practice Lab people hunt planted bugs in an order form and drill boundary values and HTTP status codes. Clean reading layout with a sidebar, in light and dark. ' +
  'Also known as a QA tutorial, a manual testing course, or ISTQB study material.';
const fragment = '<title>QA Learning Hub</title>\n<meta name="claude:search" content="' + about + '">\n' +
  '<link rel="preconnect" href="https://fonts.googleapis.com">\n' +
  '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n' +
  '<link rel="stylesheet" href="' + fonts + '">\n' +
  '<link rel="stylesheet" href="styles.css">\n<script src="theme.js"></script>\n' + body[1].trim() + '\n<script src="host.js"></script>\n';
fs.writeFileSync(path.join(out, 'page.html'), fragment);

// ---- local preview: the fragment inside the same skeleton the host applies
const skeleton = '<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover">' +
  '<style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}' +
  'html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#faf9f5;color:#141413}' +
  'img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}</style></head><body>\n';
fs.writeFileSync(path.join(out, 'index.html'), skeleton + fragment + '</body></html>\n');

// ---- host.js: keep the open page and the typed text when the host reloads the page for a new version
fs.writeFileSync(path.join(out, 'host.js'), `(function(){
  var hot = window.claude && window.claude.hot;
  if(!hot || !hot.snapshot || !hot.ready) return;
  var KEEP = /^(tk-|pl-bug-|qh-course-search$|qh-search$|qh-filter$)/;   // free-text and choice fields that app.js draws with fixed ids
  function fields(){ return [].filter.call(document.querySelectorAll("#qh-app input, #qh-app textarea, #qh-app select"), function(e){ return KEEP.test(e.id); }); }
  function isTick(e){ return e.type === "checkbox" || e.type === "radio"; }
  hot.snapshot(function(){ return { hash: location.hash, values: fields().map(function(e){ return [e.id, isTick(e) ? e.checked : e.value]; }) }; });
  hot.ready(function(state){
    if(!state || typeof state.hash !== "string") return;
    function fill(){
      (state.values || []).forEach(function(v){
        var e = document.getElementById(v[0]);
        if(!e || !KEEP.test(e.id) || (isTick(e) ? e.checked : e.value) === v[1]) return;
        if(isTick(e)) e.checked = v[1] === true; else e.value = String(v[1]);
        ["input", "change"].forEach(function(n){ e.dispatchEvent(new Event(n, { bubbles: true })); });
      });
    }
    if(location.hash === state.hash) return fill();
    window.addEventListener("hashchange", fill, { once: true });   // app.js listens first, so the page is already drawn
    location.hash = state.hash;
  });
})();
`);

['theme.js', 'practice.js', 'app.js'].forEach(f => fs.copyFileSync(path.join(root, f), path.join(out, f)));
copyDir(path.join(root, 'data'), path.join(out, 'data'));
console.log('built ' + out);
