// Content integrity checks (no browser needed): loads the data files into a fake window and verifies structure,
// locale parity, quiz quality, glossary hygiene and the toolkit reference data. Exits non-zero on any FAIL.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.resolve(__dirname, '..');
const win = {}; const ctx = vm.createContext({ window: win });
const load = f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
['data/tutorials.js', 'data/glossary.js', 'data/quiz.js', 'data/toolkit.js', 'practice.js'].forEach(load);
const LOCALES = ['uk', 'pl', 'es', 'it', 'de'];
LOCALES.forEach(c => load('data/locales/' + c + '.js'));
// English UI strings live in app.js (EN_UI); read them without running the app.
const appSrc = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const enUi = vm.runInContext('(' + /var EN_UI = (\{[\s\S]*?\n  \});/.exec(appSrc)[1] + ')', ctx);

const en = { modules: win.QAHUB_MODULES, quizzes: win.QAHUB_QUIZZES, glossary: win.QAHUB_GLOSSARY };
const L = win.QAHUB_LOCALES, tk = win.QAHUB_TOOLKIT;
const results = [];
const check = (name, ok, extra) => results.push((ok ? 'PASS ' : 'FAIL ') + name + (extra ? '  [' + extra + ']' : ''));

// ---- English structure
check('15 modules, numbered 1..15 in order', en.modules.length === 15 && en.modules.every((m, i) => m.num === i + 1), en.modules.length + ' modules');
check('module ids are unique', new Set(en.modules.map(m => m.id)).size === en.modules.length);
check('every module has title, summary, overview, takeaway and at least one lesson', en.modules.every(m => m.title && m.summary && m.overview && m.takeaway && m.lessons.length > 0));
check('every module has a quiz bank', en.modules.every(m => Array.isArray(en.quizzes[m.id]) && en.quizzes[m.id].length >= 8));
check('no quiz bank without a module', Object.keys(en.quizzes).every(k => en.modules.some(m => m.id === k)));

// ---- Quiz quality
const quizProblems = [];
Object.entries(en.quizzes).forEach(([id, qs]) => qs.forEach((q, i) => {
  const tag = id + '#' + (i + 1);
  if (!q.q || !q.explain) quizProblems.push(tag + ' missing question/explanation');
  if (!Array.isArray(q.options) || q.options.length !== 4) quizProblems.push(tag + ' needs exactly 4 options');
  else {
    if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct > 3) quizProblems.push(tag + ' correct index out of range');
    if (new Set(q.options.map(o => o.trim().toLowerCase())).size !== 4) quizProblems.push(tag + ' duplicate options');
  }
}));
check('every quiz question has 4 distinct options, a valid answer and an explanation', quizProblems.length === 0, quizProblems.slice(0, 3).join('; '));

// A learner must not be able to pass by option length alone (longest, second longest...). Chance is 25%.
const lengthRank = (q, k) => q.options.filter((o, i) => i !== k && o.length > q.options[k].length).length;
const banks = [['en', en.quizzes]].concat(LOCALES.map(c => [c, L[c].quizzes]));
const rankShare = banks.map(([c, z]) => { const n = [0, 0, 0, 0]; let all = 0; Object.values(z).flat().forEach(q => { n[lengthRank(q, q.correct)]++; all++; }); return [c, n.map(x => Math.round(100 * x / all))]; });
check('quizzes: option length does not give the answer away (each length rank holds under 45% of correct answers, in every language)', rankShare.every(([, r]) => r.every(x => x < 45)), rankShare.map(([c, r]) => c + ' ' + r.join('/')).join(', '));
check('Modules 14 and 15 quizzes: correct answers are spread evenly over the four positions', ['technical-skills', 'automation-tools'].every(id => [0, 1, 2, 3].every(p => en.quizzes[id].filter(q => q.correct === p).length === 4)));

// ---- Glossary
const cats = ['Functional', 'Non-Functional', 'Structural', 'Change-Related', 'Specialized', 'General'];
const seen = {}, dups = [];
en.glossary.forEach(g => { const k = g.term.toLowerCase(); if (seen[k]) dups.push(g.term); seen[k] = 1; });
check('glossary: no duplicate terms', dups.length === 0, dups.join(', '));
check('glossary: every entry has a term, a definition and a known category', en.glossary.every(g => g.term && g.def && cats.indexOf(g.cat) !== -1));

// ---- Locale parity (every locale mirrors English 1:1)
LOCALES.forEach(code => {
  const l = L[code], p = [];
  if (l.modules.length !== en.modules.length) p.push('modules ' + l.modules.length + '/' + en.modules.length);
  en.modules.forEach((m, i) => {
    const lm = l.modules[i]; if (!lm) return;
    if (lm.id !== m.id || lm.num !== m.num) p.push('module order @' + i);
    if (lm.lessons.length !== m.lessons.length) p.push(m.id + ' lessons ' + lm.lessons.length + '/' + m.lessons.length);
    ['title', 'summary', 'overview', 'takeaway'].forEach(k => { if (m[k] && !lm[k]) p.push(m.id + ' missing ' + k); });
    const lq = (l.quizzes || {})[m.id] || [], eq = en.quizzes[m.id] || [];
    if (lq.length !== eq.length) p.push(m.id + ' quiz ' + lq.length + '/' + eq.length);
    lq.forEach((q, j) => { if (eq[j] && (q.correct !== eq[j].correct || q.options.length !== 4)) p.push(m.id + ' q' + (j + 1) + ' answer differs'); });
  });
  if ((l.glossary || []).length !== en.glossary.length) p.push('glossary ' + (l.glossary || []).length + '/' + en.glossary.length);
  const missing = Object.keys(enUi).filter(k => !(k in (l.ui || {}))), extra = Object.keys(l.ui || {}).filter(k => !(k in enUi));
  if (missing.length) p.push('ui missing: ' + missing.slice(0, 5).join(','));
  if (extra.length) p.push('ui extra: ' + extra.slice(0, 5).join(','));
  check('locale ' + code + ' mirrors English (modules, lessons, quizzes, glossary, UI keys)', p.length === 0, p.join(' | '));
});

// ---- UI strings: placeholders used by tf() must survive translation
const placeholders = s => (String(s).match(/\{\w+\}/g) || []).sort().join(',');
const phProblems = [];
LOCALES.forEach(code => Object.keys(enUi).forEach(k => { if (L[code].ui[k] != null && placeholders(L[code].ui[k]) !== placeholders(enUi[k])) phProblems.push(code + '.' + k); }));
check('UI placeholders ({n}, {conf}, ...) are intact in every locale', phProblems.length === 0, phProblems.slice(0, 4).join(', '));

// ---- Lesson HTML: markup sanity that the sanitizer would otherwise hide
const htmlProblems = [];
const allMods = [['en', en.modules]].concat(LOCALES.map(c => [c, L[c].modules]));
allMods.forEach(([code, mods]) => mods.forEach(m => m.lessons.forEach(l => {
  ['table', 'ul', 'ol', 'div', 'p', 'pre'].forEach(tag => {
    const open = (l.body.match(new RegExp('<' + tag + '[\\s>]', 'g')) || []).length, close = (l.body.match(new RegExp('</' + tag + '>', 'g')) || []).length;
    if (open !== close) htmlProblems.push(code + ' ' + m.id + ' "' + l.h.slice(0, 24) + '" <' + tag + '> ' + open + '/' + close);
  });
})));
check('lesson HTML: tags are balanced in every lesson and locale', htmlProblems.length === 0, htmlProblems.slice(0, 3).join('; '));

// Code samples are the same in every language, so a fix in one can't be forgotten in another.
const codeOf = m => m.lessons.map(l => (l.body.match(/<pre>[\s\S]*?<\/pre>/g) || []).join('')).join('|');
check('Modules 14 and 15: code samples are identical in every locale', [13, 14].every(i => codeOf(en.modules[i]) && LOCALES.every(c => codeOf(L[c].modules[i]) === codeOf(en.modules[i]))));

// ---- Typography: brackets and quotes are paired, and no invisible or damaged characters hide in any text
const textProblems = [], CLOSES = { ')': '(', ']': '[', '}': '{', '»': '«' };
const inspect = (where, s) => {
  if (/[\u0000-\u0008\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFEFF\uFFFD]/.test(s)) textProblems.push(where + ' invisible or damaged character');
  const plain = s.replace(/<pre>[\s\S]*?<\/pre>|<code>[\s\S]*?<\/code>/g, '').replace(/<[^>]+>/g, ''), open = [];
  for (const ch of plain) { if ('([{«'.includes(ch)) open.push(ch); else if (CLOSES[ch] && open.pop() !== CLOSES[ch]) { open.push('!'); break; } }
  if (open.length) textProblems.push(where + ' unpaired bracket: ' + plain.trim().slice(0, 60));
  const n = c => plain.split(c).length - 1;
  // “ opens in English and Polish text but closes in German („…“), so either reading may balance.
  if (n('”') !== n('„') + n('“') && n('“') !== n('„') + n('”')) textProblems.push(where + ' unpaired quotes: ' + plain.trim().slice(0, 60));
};
const inspectAll = (where, o) => { if (typeof o === 'string') inspect(where, o); else if (o && typeof o === 'object') Object.keys(o).forEach(k => inspectAll(where + '.' + k, o[k])); };
inspectAll('en', { modules: en.modules, quizzes: en.quizzes, glossary: en.glossary, ui: enUi });
LOCALES.forEach(c => inspectAll(c, L[c]));
check('texts: brackets and quotes are paired, no invisible or damaged characters, in every language', textProblems.length === 0, textProblems.length + ' ' + textProblems.slice(0, 12).join(' | '));
// Links inside the app must lead somewhere.
const routes = new Set(['#/home', '#/quiz', '#/quiz/final', '#/glossary', '#/toolkit', '#/practice', '#/search'].concat(en.modules.flatMap(m => ['#/module/' + m.id, '#/quiz/' + m.id])));
const deadLinks = [];
allMods.forEach(([code, mods]) => mods.forEach(m => m.lessons.forEach(l => (l.body.match(/href="#[^"]*"/g) || []).forEach(h => { if (!routes.has(h.slice(6, -1))) deadLinks.push(code + ' ' + m.id + ' ' + h); }))));
check('every in-app link in a lesson points to a real page', deadLinks.length === 0, deadLinks.slice(0, 3).join('; '));
// Figures whose original source can't be traced must not come back as facts.
check('no lesson or quiz presents the untraceable "IBM System Sciences Institute" figure as a fact', ![en].concat(LOCALES.map(c => L[c])).some(x => /IBM System/.test(JSON.stringify([x.modules, x.quizzes]))));

// ---- Practice Lab logic
const P = win.QAHUB_PRACTICE, good = { name: 'Ann Lee', age: '30', email: 'ann@example.com', qty: '1', promo: '' };
const judge = o => P.judge(Object.assign({}, good, o)), bugsOf = o => judge(o).bugs.join(',');
const triggers = [['B1', { name: '   ' }], ['B2', { name: 'a'.repeat(30) }], ['B3', { age: '18' }], ['B4', { age: '20.5' }], ['B4', { age: '20,5' }], ['B5', { email: 'ann@example' }], ['B6', { qty: '0' }], ['B7', { qty: '5' }], ['B8', { promo: 'save5' }]];
const wrong = triggers.filter(([id, o]) => bugsOf(o) !== id).map(([id, o]) => id + ' got ' + bugsOf(o));
check('bug hunt: each of the 8 defects is reachable and identified on its own', wrong.length === 0 && new Set(triggers.map(x => x[0])).size === P.BUG_IDS.length, wrong.join('; '));
const clean = [{}, { name: 'Al' }, { name: ' Al ' }, { name: 'a'.repeat(29) }, { name: 'A' }, { name: '' }, { name: 'a'.repeat(31) }, { age: '19' }, { age: '99' }, { age: '100' }, { age: '17' }, { age: '' }, { age: 'x' }, { age: '-20' }, { age: '1e2' }, { age: '20.0' },
  { email: '' }, { email: '@example.com' }, { email: 'a b@example.com' }, { email: 'ann@.com' }, { email: 'ann@example.' }, { email: 'a@b@c.com' }, { qty: '10' }, { qty: '11' }, { qty: '2.5' }, { qty: '-1' }, { qty: '4' }, { qty: '6' }, { promo: 'SAVE5' }, { promo: ' SAVE5 ' }, { promo: 'OTHER' }];
const noisy = clean.filter(o => bugsOf(o) !== '').map(o => JSON.stringify(o) + ' ' + bugsOf(o));
check('bug hunt: correct behaviour is never called a defect (31 inputs)', noisy.length === 0 && clean.length === 31, noisy.join('; '));
check('bug hunt: totals follow the form (4 = 80, 5 = 100 without the missing discount, 6 = 108, SAVE5 = 15)', judge({ qty: '4' }).total === 80 && judge({ qty: '5' }).total === 100 && judge({ qty: '6' }).total === 108 && judge({ promo: 'SAVE5' }).total === 15);
check('bug hunt: several defects in one submission are all reported', bugsOf({ qty: '5', promo: 'save5' }) === 'B7,B8' && bugsOf({ age: '18', email: 'a@b' }) === 'B3,B5');
const bva = (t, m) => P.checkBoundary(t, 10, 20, m);
check('boundary drill: two-value and three-value sets', P.boundaryValues(10, 20, 'two').join() === '9,10,20,21' && P.boundaryValues(10, 20, 'three').join() === '9,10,11,19,20,21');
check('boundary drill: order, separators and repeats do not matter; missing and extra values are reported', bva('21; 9 10,20,20', 'two').ok && bva('9,10,20', 'two').missing.join() === '21' && bva('9,10,15,20,21', 'two').extra.join() === '15' && !bva('', 'two').valid && !bva('9,ten', 'two').valid);
check('status drill: 12 items, each with 4 distinct named options that include the answer and have a translated text', P.STATUS_ITEMS.length === 12 && P.STATUS_ITEMS.every(i => i.options.length === 4 && new Set(i.options).size === 4 && i.options.includes(i.code) && i.options.every(c => P.STATUS_TEXT[c]) && enUi['sc' + i.n]));
check('every seeded defect has a text and a rule', P.BUG_IDS.every(id => enUi['bug' + id] && enUi['bugR' + P.BUG_RULE[id]]));

// ---- UI strings: none left behind
const appCode = appSrc.replace(/var EN_UI = \{[\s\S]*?\n  \};/, '');
const dynamic = /^(stage\d(Title|Desc)|statQ\d|statNote\d|impact\d|like\d|bugR\d|bugB\d|sc\d+)$/;
const unused = Object.keys(enUi).filter(k => !dynamic.test(k) && !appCode.includes('"' + k + '"'));
check('no unused UI strings', unused.length === 0, unused.join(', '));

// ---- Toolkit reference data
check('toolkit: 13 checklist items numbered 1..13', tk.checklist.length === 13 && tk.checklist.every((c, i) => c.n === i + 1 && c.title && c.look));
check('toolkit: pitfalls cover "All languages" plus 12 stacks, each with at least one group of items', tk.pitfalls.length === 13 && tk.pitfalls[0].id === 'all' && tk.pitfalls.every(p => p.id && p.name && p.groups.length && p.groups.every(g => g.label && g.items.length)));
check('toolkit: commands exist for Linux, Windows and macOS', ['linux', 'windows', 'macos'].every(id => tk.commands.some(c => c.id === id && c.items.length >= 5)));
// Reference text is escaped when rendered, so a tag would show literally; flag anything that looks like real markup.
check('toolkit: no HTML tags or event handlers in reference strings', !/<\s*\/?\s*(script|img|svg|iframe|a|b|i|div|span|style|link)\b|\bon\w+\s*=/i.test(JSON.stringify(tk)));

console.log(results.join('\n'));
process.exit(results.some(l => l.startsWith('FAIL')) ? 1 : 0);
