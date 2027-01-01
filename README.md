# QA Learning Hub

An interactive, self-contained software testing course — built as a single-page web app with tutorials, hands-on practice, a searchable glossary, and auto-graded quizzes. No backend, no dependencies, and no third-party requests: serve the folder and it runs. An optional build packages only the files a host needs.

**Live site:** https://aleks108-heaven.github.io/qa-learning-hub/ (the full version, updated from `master`)

**Demo copy:** https://claude.ai/artifact/2CfVxTa4v5ZQYyLi2y4L7L (a snapshot updated by hand, so it may lag behind; it has no buttons for saving progress to a file or downloading a report)

## Good to know

- **Progress is kept separately in each place**: every browser, the live site, the demo copy and a copy on your computer each have their own. To move it, except to or from the demo copy, use *Save progress to a file* and then *Load progress from a file* on the dashboard.
- **An update can take about 10 minutes to appear** on the live site, because browsers keep the previous files for that long.
- **Checked in:** the live site passed all interface checks in Microsoft Edge on a computer, including at phone width. It has not been checked on a real phone or in Safari on an Apple device.

## What's inside

- **15 tutorial modules, 154 lessons** — from manual testing fundamentals through security testing and automation to AI testing, evidence-based reporting, the technical skills behind them (SQL, DevTools, logs, Git, mobile) and hands-on automation tools (Playwright, pytest, GitHub Actions, k6)
- **A Practice Lab** (`#/practice`) — a bug hunt in an order form with 8 planted defects, a boundary-value drill and an HTTP status-code drill
- **244 quiz questions** across per-module quiz banks, plus a 20-question mixed Final Exam that always includes at least one question from every module and then lists the modules worth reviewing
- **Course search** (`#/search`, Ctrl/⌘+K) across lessons and glossary terms, with links straight to a lesson (`#/module/<id>/<n>`)
- **208-term glossary**, searchable and filterable by category, with alphabet-aware A-Z navigation
- **A QA Toolkit** (`#/toolkit`) — a severity calculator, a final-status helper, a defect-record builder (copy or download Markdown) and a reference library of language pitfalls, read-only host commands and a 13-item host security checklist
- **6 languages** — English, Ukrainian, Polish, Spanish, Italian, German — with a language switcher; every lesson, quiz question, and glossary entry is translated, not just the UI chrome (the toolkit's reference lists are English only, by design: they are tool names, commands and rule names)
- **A guided learning path** on the dashboard that groups the modules into seven stages, with one card per module and a course progress bar
- **Per-viewer progress tracking** (module completion, quiz best-scores, bugs found in the Practice Lab) saved locally in the browser — nothing is sent to a server. Progress can be saved to a file and loaded in another browser
- **Accessible by design** — keyboard and screen-reader support, WCAG AA text contrast, reduced-motion support, and an Auto / Light / Dark theme picker (see [Accessibility](#accessibility))
- **Hardened** — strict Content-Security-Policy, HTML allowlist sanitizer, validated storage and routes, self-hosted fonts (see [Security](#security))

## Learning path

The dashboard groups the modules into seven stages. Newcomers can take them in order; experienced testers can jump to the stage they need. Each module also opens with a detailed overview of what it covers.

| Stage | Modules | Focus |
|-------|---------|-------|
| 1 · Foundations | 1–3 | Vocabulary, principles, test design techniques, the testing-types landscape |
| 2 · Hands-on testing | 4–6 | Ad hoc, exploratory and REST API testing |
| 3 · Certification & career | 7–8 | ISTQB® CTFL v4.0 exam prep, the QA toolbox and career growth |
| 4 · Engineering quality at scale | 9–11 | Test/QA architecture, application security, performance, UI/UX and automation |
| 5 · AI testing | 12 | Using AI to test, and testing AI-based systems |
| 6 · Verification & reporting | 13 | Evidence rules, rating findings, defect records, report verdicts, code and host review checklists |
| 7 · Technical skills | 14–15 | SQL, browser DevTools, logs and the command line, Git, mobile testing basics; Playwright, pytest, GitHub Actions and k6 |

Every module ends with a quiz; the mixed Final Exam is the checkpoint at the end.

## Modules

| # | Module | Lessons | Quiz Qs |
|---|--------|---------|---------|
| 1 | Manual Testing Fundamentals | 17 | 14 |
| 2 | Software Testing Techniques & Test Case Design | 12 | 15 |
| 3 | Types of Software Testing — Reference Catalogue | 8 | 14 |
| 4 | Ad Hoc Testing | 9 | 11 |
| 5 | Exploratory Testing | 16 | 23 |
| 6 | REST API Testing | 16 | 24 |
| 7 | ISTQB® CTFL v4.0 Certification Track | 10 | 16 |
| 8 | QA Toolbox & Career Growth | 11 | 18 |
| 9 | QA & Test Architecture | 8 | 16 |
| 10 | Security Testing & AppSec | 8 | 15 |
| 11 | Performance, UI/UX & Automation Testing in Practice | 7 | 16 |
| 12 | AI Testing: Using AI & Testing AI | 8 | 14 |
| 13 | Verification, Audit & Reporting in Practice | 8 | 16 |
| 14 | Technical Skills for Testers: SQL, DevTools, Logs & Git | 8 | 16 |
| 15 | Automation Tools in Practice: Playwright, pytest, CI & k6 | 8 | 16 |

Module 5 goes from the basics to practice: test charters and a charter library, running and debriefing time-boxed sessions, practical heuristics, risk-based worked examples (login, REST API, multi-tenancy), and turning discoveries into automated regression checks. Module 6 covers request/response anatomy, status codes, input and boundary design, schema and contract testing, tenant isolation, idempotency and concurrency, the OWASP API Security Top 10 (2023), Postman/Playwright automation with CI/CD, and a junior QA roadmap.

Module 12 covers both sides of AI testing: AI-assisted and agentic test tools (and how to evaluate them), and testing ML and generative-AI systems — statistical oracles, the confusion matrix and precision/recall/F1, drift monitoring, hallucination and prompt-injection checks, and the ISTQB CT-AI certification.

Module 13 is about the output of testing: the Confirmed / Suspected / Not Tested evidence rules and the four verification modes, safe scoping, severity as impact × likelihood with confidence reported separately, the defect record, the five final verdicts and the ordered rules that choose between them, language-specific code-review pitfalls, and read-only host health and security checks. It ends with a worked example: a real defect found while reviewing this app (the Final Exam omitting whole modules), written up as a finding. The QA Toolkit page puts the calculators, the record builder and the checklists behind it.

Module 14 covers what a tester uses to look behind the interface: reading and checking data with SQL, the browser DevTools, logs and stack traces, Git, and mobile testing basics. It ends with one defect traced from the screen to the database. The SQL examples were run on SQLite and return the results the lessons describe.

Module 15 is where the tools named in Modules 8, 9 and 11 get used: choosing a tool from the risk, a Playwright browser test and its evidence, an access-rights test through the Playwright API, pytest parameters and fixtures, a GitHub Actions workflow, a k6 threshold, and finding the cause of a flaky test. The main Playwright, pytest and k6 examples were run; the workflow was checked with actionlint but not run on GitHub.

Module 7 is a study-companion overview of the ISTQB Foundation Level v4.0 syllabus — written originally, not reproduced from the copyrighted textbook it's inspired by (see the "Recommended reading" callout on that module for the source citation).

## Tech stack

Plain HTML/CSS/JavaScript (no framework, no bundler, no transpiler; it targets any current browser, since the code uses ES2015 features such as template literals and `Object.assign`). Content lives in plain JS data files that the app reads at runtime:

```
qa-learning-hub/
├── index.html              # shell — doctype/charset/viewport, CSP, skip link, sidebar, main content area, script tags
├── theme.js                # applies the saved theme before the first paint (window.QAHUB_THEME)
├── practice.js             # Practice Lab rules and answers, no DOM (window.QAHUB_PRACTICE), so content.js can test it
├── app.js                  # router, rendering, search, quiz engine, QA Toolkit, i18n, progress persistence, HTML sanitizer
├── styles.css              # design system: tokens (color, type, radius), light + dark mode, focus/reduced-motion rules
├── fonts.css               # @font-face rules for the self-hosted fonts
├── favicon.svg             # tab icon (a missing icon made every page load log a 404)
├── fonts/                  # woff2 files (Latin, Latin-Extended, Cyrillic) + LICENSES.md (SIL OFL 1.1)
├── _headers                # security headers for hosts that support them (Netlify, Cloudflare Pages)
├── SECURITY.md             # threat model, controls, review findings, how to re-run the checks
├── tests/                  # syntax.js, assets.js, content.js (no browser); attack.js, sanitizer-csp.js, ui.js, a11y.js (browser); cross-browser.js (optional); serve.js
├── tools/verify.js         # runs all seven checks in parallel, then makes one build
├── tools/build.js          # packages the site into dist/ (git-ignored) and checks every reference
├── tools/build-artifact.js # builds the copy published as the live demo (see "Rebuilding the demo artifact")
├── .github/workflows/verify.yml # GitHub Actions: the same seven checks and a build on every push; publishes master to GitHub Pages
├── .gitlab-ci.yml          # GitLab pipeline: validate -> test (+ SAST, secret detection) -> Pages deploy
└── data/
    ├── tutorials.js         # window.QAHUB_MODULES — all lesson content (English)
    ├── quiz.js               # window.QAHUB_QUIZZES — all quiz banks (English)
    ├── glossary.js           # window.QAHUB_GLOSSARY — all glossary entries (English)
    ├── toolkit.js            # window.QAHUB_TOOLKIT — QA Toolkit reference lists (English only)
    └── locales/
        ├── uk.js             # Ukrainian translation (mirrors the English structure)
        ├── pl.js             # Polish
        ├── es.js             # Spanish
        ├── it.js             # Italian
        └── de.js             # German
```

Each locale file sets `window.QAHUB_LOCALES.<code> = { ui, catLabels, modules, quizzes, glossary }`, mirroring the English content 1:1 by module `id` and quiz-question position — `app.js` picks the active locale (persisted in `localStorage`) and renders from it.

## Running locally

No install needed — just serve the folder and open it:

```bash
cd qa-learning-hub
python -m http.server 8000
# then open http://localhost:8000
# (or: node tests/serve.js  ->  http://localhost:8766)
```

Opening `index.html` with a double click also works (checked in Microsoft Edge). Progress saved that way is separate from the live site (see [Good to know](#good-to-know)).

`index.html` declares UTF-8 itself, so non-ASCII text (™, ®, —, Cyrillic and accented letters) renders correctly even from servers that send no charset header.

## Design system

`styles.css` is organized around tokens, so a change in one place propagates everywhere:

- **Color** — semantic tokens (`--bg`, `--surface`, `--ink`, `--ink-soft`, `--accent`, `--good`, `--bad`, `--warn`, plus `-soft` backgrounds) each holding its light and dark value in one `light-dark()` declaration. The theme follows the system unless the visitor picks one, which sets `data-theme` and with it `color-scheme`. `--accent` (brand, links, active state) and `--good` (success, passed) are deliberately different greens. `--border-strong` is for form controls and state markers and meets 3:1 non-text contrast; `--border` is for decorative dividers.
- **Type** — a 9-step scale (`--fs-2xs` … `--fs-score`; it was 21 ad-hoc sizes) and three families: Fraunces for headings, IBM Plex Sans for body (with real italics), IBM Plex Mono for code. Source Serif 4 is the Cyrillic fallback for headings because Fraunces has no Cyrillic glyphs.
- **Radius** — `--r-xs/sm/md/lg/pill` (it was 11 values). **Shadow** — `--shadow`, `--shadow-hover`.
- **Layout** — `--header-h` is `0` on desktop and the height of the sticky header on mobile; sticky toolbars and scroll targets offset themselves with it.
- **Utilities** — `.sr-only`, `.lede`, `.cta-row.{stack,split,wide,tight}`. The app's HTML strings no longer carry static inline styles.
- `color-scheme` and `accent-color` make native controls (radios, selects, scrollbars) follow the theme.

## Accessibility

- **Document** — real doctype, `lang` kept in sync with the language switcher, viewport meta, `<nav>`/`<main>`/`<section>` landmarks, a per-page `<title>`, and one `h1` per page with lesson headings as `h2`.
- **Navigation** — a skip link comes first in the tab order; focus moves to the page heading on every route change; the current page has `aria-current="page"`; the mobile menu button has `aria-expanded`/`aria-controls`; module status (completed / in progress) is exposed as text, not only a colored dot (hollow ring vs filled dot as well).
- **Quizzes** — choosing an option only marks it; **Check answer** commits it, so a stray click or arrow key cannot lock in a mistake. Selecting updates in place, so keyboard focus and arrow-key navigation survive. After checking, focus moves to *Next* (described by the explanation); correct and incorrect options carry a ✓/✗ glyph and hidden text in addition to color; the progress bar has `role="progressbar"`; the results page focuses its heading.
- **Forms and tables** — glossary search and category filter have accessible names and a polite live result count; scrollable tables are keyboard-focusable regions named after their lesson; header cells have `scope`.
- **Visual** — text contrast is at least 4.8:1 in both themes; form-control borders meet 3:1; a visible `:focus-visible` ring; `prefers-reduced-motion` disables transitions, hover lifts and smooth scrolling.
- **Mobile** — the sticky header no longer covers the glossary toolbar or lesson/A–Z jump targets; the open menu scrolls inside the viewport.

## Security

The app has no server, so its attack surface is the URL, `localStorage`, the content files and the hosting layer. In short: all dynamic text is escaped; route ids and stored progress are validated; lesson HTML goes through an allowlist sanitizer; search, practice and toolkit input is never rendered as HTML; a strict CSP (no `unsafe-inline`, no third-party hosts, no `connect-src`) backs all of it up; fonts are self-hosted so nothing is requested from third parties. Full threat model, findings and the way to re-run the checks are in [SECURITY.md](SECURITY.md).

## Testing

One command runs all seven checks side by side and, only if they all pass, makes one build in `dist/` (about 25 seconds):

```bash
node tools/verify.js             # seven checks, then the build
node tools/verify.js --no-build  # checks only
```

It needs Node 22+ and Edge or Chrome (set `BROWSER=…` if it isn't auto-detected), and no npm install. The browser checks drive the real app headless over the DevTools protocol.

| # | Check | File | What it proves |
|---|-------|------|----------------|
| 1 | Syntax | `tests/syntax.js` | Every JS file parses |
| 2 | Assets & CSP | `tests/assets.js` | Every referenced file exists; the CSP allows no inline code or third-party hosts; no hidden Unicode characters in the source; no risky DOM calls |
| 3 | Content & locales | `tests/content.js` | All six languages match in structure; quiz, glossary, toolkit and Practice Lab data are sound; answer length does not give quiz answers away; brackets and quotation marks are paired |
| 4 | Security attacks | `tests/attack.js` | XSS through links, storage, every text input and a loaded progress file fails; so do crafted ids, broken storage, sanitizer bypasses and CSP bypasses |
| 5 | Sanitizer & CSP | `tests/sanitizer-csp.js` | The sanitizer changes no real lesson (154 × 6 languages = 924) and neutralizes hostile HTML |
| 6 | UI behavior | `tests/ui.js` | Focus, titles, quizzes, exam coverage, search, Practice Lab, toolkit, theme, locales, progress file, mobile (127 checks) |
| 7 | Accessibility | `tests/a11y.js` | Names, headings, ids, contrast, target size and no sideways scroll: 22 pages × 2 themes × 2 widths. In every language: dropdown texts, tables and the header fit a 320 px screen, and tables also fit at 641 and 900 px |

To run a browser check alone, start `node tests/serve.js` first (port 8766).

**Firefox and Safari's engine.** `tests/cross-browser.js` walks through the main journeys in Firefox and WebKit. It needs Playwright, which this project does not install, so it is not one of the seven checks. Point it at a copy you already have:

```bash
PLAYWRIGHT=/path/to/node_modules/playwright-core node tests/cross-browser.js
```

The tests exit non-zero on any `FAIL` or `VULNERABLE` result, so they can gate a pipeline. Set `NO_SANDBOX=1` when running as root in a container. `ui.js` also passes against the artifact build (see below): it skips the favicon checks there, because the host owns the icon.

## Rebuilding the demo artifact

The demo copy is hosted by Claude's artifact viewer, which differs from a normal static site: it wraps the page in its own skeleton and CSP, allows fonts only from Google Fonts, drives light/dark through a `data-theme` attribute, and sets its own `body` font. `node tools/build-artifact.js [outDir]` produces a copy that accounts for that:

- `page.html` is the page as a fragment (title, Google Fonts link, stylesheet, markup) with no meta CSP of its own;
- `styles.css` gets a safe-area-aware mobile header, and the app font restored on `body`;
- `index.html` is the same page inside an emulated host skeleton, for local testing: `ROOT=<outDir> node tests/serve.js`, then `node tests/ui.js`.

The builder also hides the *Download* button and the progress file buttons, because the host blocks downloads, and adds `host.js`, which puts the open page and typed text back when a new version reloads it.

Publish `index.html` (or `page.html`, if the publishing tool adds its own skeleton) plus `styles.css`, `theme.js`, `practice.js`, `app.js`, `host.js` and `data/**` to the existing artifact URL. The self-hosted fonts, `_headers` and the meta CSP are for normal hosting and are not part of the artifact.

## Continuous integration (GitHub Actions)

`.github/workflows/verify.yml` runs `node tools/verify.js` (the seven checks and a build) on Ubuntu with Google Chrome for every push, for pull requests from forks, and on demand from the *Actions* tab. The checking job can only read the code, and every action is pinned to an exact commit.

On `master`, when all seven checks pass, a second job publishes that same build (`dist/`, without tests or notes) to GitHub Pages: <https://aleks108-heaven.github.io/qa-learning-hub/>. If a check fails, the live site stays as it was. GitHub Pages can't set custom HTTP headers, so there the meta CSP in `index.html` is the only policy (see [SECURITY.md](SECURITY.md)).

## Continuous integration (GitLab)

`.gitlab-ci.yml` defines three stages (the file must be named exactly `.gitlab-ci.yml`; GitLab ignores `gitlab-ci.yaml`):

| Stage | Job | What it does |
|-------|-----|--------------|
| validate | `syntax` | `node tests/syntax.js`: every JS file parses |
| validate | `content` | `node tests/content.js`: locale parity, quiz and glossary hygiene, toolkit data (no browser) |
| validate | `assets` | `node tests/assets.js`: every script/style/font referenced by `index.html` and `fonts.css` exists; the CSP must start from `default-src 'none'` and may not contain `unsafe-inline`, `unsafe-eval`, wildcards or third-party hosts |
| test | `security-attacks`, `sanitizer-and-csp`, `ui-regression`, `accessibility` | The four browser suites in headless Chromium (installed in the job; `node:22-bookworm` image, `NO_SANDBOX=1`) |
| test | `sast`, `secret_detection` | GitLab's Security/SAST and Security/Secret-Detection templates (secret detection also scans history) |
| deploy | `pages` | `node tools/build.js public`, published to GitLab Pages, default branch only |

Pipelines run for merge requests and for branches without an open merge request. GitLab Pages can't set custom HTTP headers, so on Pages the meta CSP in `index.html` is the only policy (see [SECURITY.md](SECURITY.md)). Before first use, check that shared runners are enabled for the project. The pipeline was validated as YAML and its validate-stage logic was exercised locally, but it has not yet run on a GitLab runner.

## Changelog — January 2027 (Module 15, progress file, wider attack checks)

| Area | What changed |
|------|--------------|
| Content | Module 15, *Automation Tools in Practice*: 8 lessons, 16 quiz questions and 12 glossary terms in all six languages. The topics come from QA Atlas, a separate Ukrainian automation reference; the text was rewritten to extend Modules 8, 9 and 11 instead of repeating them |
| Dashboard | Save progress to a file and load it in another browser. Loading merges: it keeps the further status, the better score and every bug found |
| Phones and narrow windows | A table that does not fit now shows each row as a card instead of hiding columns; the text fields of the defect record grow with their text; dropdown options are short enough for a phone; the header stays on two lines in Ukrainian and Polish, so it no longer covers the glossary search |
| Security checks | Five new attack groups (A12–A16), plus checks for hidden Unicode characters, risky DOM calls and unpaired brackets or quotation marks (see [SECURITY.md](SECURITY.md)) |
| Tooling | The attack and sanitizer checks run in parallel parts; GitHub Actions runs all seven checks on every push |

**Facts corrected in all languages**

- Lesson 8.2 names Reqnroll instead of SpecFlow, which [reached end of life on 31 December 2024](https://reqnroll.net/news/2025/01/specflow-end-of-life-has-been-announced/).
- Lesson 11.4 uses the new name of LambdaTest, [TestMu AI](https://www.testmuai.com/lambdatest-is-now-testmuai/).
- Wrong closing quotation marks fixed in 18 German and Polish lessons.

All lessons, quizzes, glossary entries and the toolkit were then reread, and claims about standards, tools, certifications and statistics were checked against the sources linked here. The main corrections:

| Topic | Was | Now |
|-------|-----|-----|
| PIN example (2.5) | The table blocked the account after four wrong PINs, the text said three | Both say three |
| ISTQB exam (Module 7) | White-box techniques at K3, tool categories at K1, four test levels, wrong lesson references | Matches the [CTFL v4.0.1 syllabus](https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf) |
| Certifications (7.10, 8.8) | CTFL-AT and CSTE recommended as current | [CTFL-AT is being retired](https://istqb.org/certifications/certified-tester-foundation-level-agile-tester-ctfl-at/) in 2027 and [CSTE already is](https://www.peoplecert.org/news-and-announcements/2025/certification-retirements-update) |
| DORA metrics (8.6) | Four | [Five](https://dora.dev/guides/dora-metrics/) |
| Accessibility scanners (8.9, 11.6) | "Catch 30–40% of issues" | Only part: [17–41% per tool at GOV.UK](https://accessibility.blog.gov.uk/2017/02/24/what-we-found-when-we-tested-tools-on-the-worlds-least-accessible-webpage/), [57% of issues in Deque's audits](https://www.deque.com/blog/automated-testing-study-identifies-57-percent-of-digital-accessibility-issues) |
| Average response time (11.1) | A 200 ms average with 5% of users waiting 4 seconds, which is arithmetically impossible | 400 ms |
| PATCH (6.12) | Often idempotent | [Not guaranteed to be](https://www.rfc-editor.org/rfc/rfc5789); only if the contract promises it |
| Tools | BloomRPC, Newman, OWASP ZAP, TestBash | [Archived](https://github.com/bloomrpc/bloomrpc), so Kreya; [no longer updated](https://learning.postman.com/docs/reference/newman-cli/command-line-integration-with-newman), so Postman CLI; [now ZAP](https://www.zaproxy.org/blog/2024-09-24-zap-has-joined-forces-with-checkmarx/); [now MoTaCon](https://www.ministryoftesting.com/news/testbash-is-now-motacon) |
| Glossary | 23 inaccurate definitions, such as all-pairs testing "testing all combinations" | Corrected; Domain Testing and Qualification Testing moved to Functional |

**Not tested:** the lesson 15.6 workflow on GitHub, and the sign-in setup in lesson 15.3. General testing advice that has no single authoritative source was judged by rereading, not by a citation. The translations have not had a full review by native speakers.

## Changelog — December 2026 (Module 14, Practice Lab, search, new dashboard)

| Area | What changed |
|------|--------------|
| Content | Module 14, *Technical Skills for Testers*: 8 lessons, 16 quiz questions and 10 glossary terms in all six languages |
| Content | Module 3 doubled to 8 lessons: easily confused types, specialized types, choosing types by risk, one feature tested nine ways; 6 new questions |
| Quizzes | 116 questions got new answer options in all six languages. The correct option used to be the longest in about two thirds of the questions; now it is in 9–14%, and a check in `content.js` keeps it that way |
| Practice | Practice Lab: bug hunt, boundary-value drill, status-code drill |
| Navigation | Course search, links to single lessons, a contents list that follows the reader, reading time |
| Dashboard | Shorter intro, Start/Continue button, course progress bar; each module is listed once instead of twice |
| Final Exam | Results list the modules where answers were wrong |
| Theme | Auto / Light / Dark picker; each color token is declared once with `light-dark()` |
| Tooling | `tools/verify.js` (seven checks, one build), `tools/build.js`, and new `syntax.js`, `assets.js` and `a11y.js` checks |

**Facts corrected in all languages**

- Removed the claim that a defect costs a fixed multiple more to fix later, credited to the "IBM System Sciences Institute": [no such study can be traced](https://www.theregister.com/2021/07/22/bugs_expense_bs/).
- Removed the unsourced claim that over 70% of projects cite UX as a main reason for manual testing. Two quiz questions that relied on these claims were replaced.
- Module 10 now teaches the [OWASP Top 10:2025](https://owasp.org/Top10/2025/) instead of the 2021 list.

**Ukrainian text and one claim corrected.** Every Ukrainian string was reread after a reader reported grammar slips: about 550 corrections (case and gender agreement, word-for-word calques, inconsistent terms, counts that read wrongly after numbers such as 24), then every word form was checked against a Hunspell dictionary. The same count wording was fixed in Polish. Lesson 1.15 said an early fix is about 100 times cheaper, which contradicted lesson 1.2 and has no traceable source; it now states only the principle, in all six languages.

**Known limits:** the translations have not had a full review by native speakers. **Tested in:** Edge (all checks), Firefox and WebKit (main journeys). **Not tested:** Safari on a real Apple device, a real screen reader, the GitLab pipeline on a runner.

## Changelog — late October 2026 (QA review, Module 13, QA Toolkit)

The project was reviewed with its own verification method (Module 13): evidence first, each finding labelled Confirmed / Suspected / Not Tested, rated by impact × likelihood, with the checks that passed reported too.

**Review findings**

| ID | Finding | Evidence | Severity (impact × likelihood) | Status |
|----|---------|----------|-------------------------------|--------|
| QA-001 | The Final Exam could omit whole modules: it shuffled one pooled bank, so each module's share followed its bank size | Confirmed by reading `buildQuizQuestions` and simulating 20,000 exams: about 95% left at least one module out; Module 3 averaged 0.8 of 20 questions | Medium (2 × 5 = 10) | Fixed: one question per module first, the rest drawn at random. Regression test in `ui.js` |
| QA-002 | The quiz list skipped from `h1` to `h3` | Heading-order probe on all 16 routes | Low (1 × 4 = 4) | Fixed: a visually hidden `h2` |
| QA-003 | Every page load logged a 404 for `/favicon.ico` | Browser log on all 16 routes; the logged URL named the file | Low (1 × 5 = 5) | Fixed: `favicon.svg` |
| QA-004 | *Mark complete* could not be undone and there was no way to clear progress | Reading `renderModule()` and the dashboard | Low (impact 1: only a progress label in the learner's own browser × likelihood 3 = 3) | Fixed: toggle, plus a two-step *Reset all progress* |
| QA-005 | README claimed "ES5-compatible", but the code uses `Object.assign`, template literals and `NodeList.forEach` | Reading `app.js` and `data/*.js` | Info (1 × 1 = 1) | Fixed: README states the real baseline |
| — | Dead UI string `navPractice` ("Practice") exists in all six locales but nothing uses it | `grep` | Info | Used since December 2026 as the Practice Lab link |

**Checked and healthy:** text contrast is at least 4.83:1 and control borders at least 3.5:1 in both themes; nothing scrolls sideways at 320 px on any route; no interactive target is under 24 px; the five translations matched the English structure exactly; the existing attack, sanitizer and UI suites passed before any change. **Not tested:** Firefox and Safari, a real screen reader, the GitLab pipeline on a runner, text-spacing overrides (WCAG 1.4.12).

**What was added**

| Area | What | How |
|------|------|-----|
| Content | Module 13, *Verification, Audit & Reporting in Practice*: 8 lessons, 16 quiz questions, 11 glossary terms, in all six languages | `data/tutorials.js`, `data/quiz.js`, `data/glossary.js`, `data/locales/*.js`; built from the project's QA verification and review material (evidence rules, severity scale, defect record, verdict rules, language pitfalls, host-check checklists) |
| Learning path | Stage 6, *Verification & reporting* | `PATH_STAGES` and six new UI strings |
| Feature | QA Toolkit page (`#/toolkit`): severity calculator, final-status helper, defect-record builder, reference library | `renderToolkit()` in `app.js`; reference data in `data/toolkit.js`; styles reuse the existing tokens |
| Feature | Reversible module completion; two-step progress reset | `renderModule()`, `renderHome()` |
| i18n | About 80 new UI strings in all six languages; the intro, learning-path and footer texts updated | `EN_UI` and the five locale files |
| Tests | `tests/content.js` (new, no browser); 46 new UI checks (91 total); toolkit attacks A7–A9; counts in `sanitizer-csp.js` are now computed | `tests/` |
| CI | New `content` job; `favicon.svg` published to Pages | `.gitlab-ci.yml` |

**Not changed on purpose:** the severity, finding and verdict labels stay in English in every language (they are the standard vocabulary of reports and tools), and so do the toolkit's reference lists.

## Changelog — October 2026 (design, accessibility, security)

**What changed, and how it was done**

| Area | What | How |
|------|------|-----|
| Page shell | Added doctype, `<meta charset="utf-8">`, viewport, `<html lang>`; removed a dead empty brand `<div>` and the inline script | Rewrote `index.html`. Without a charset the app showed `â€”`, `ISTQBÂ®` and `1â€“10` when served by `python -m http.server`; it also ran in quirks mode |
| Brand and navigation | Brand shown on desktop; sidebar order is Dashboard, Quizzes, Glossary, modules, language | `.topbar` is always visible, only the Menu button is mobile-only; `renderSidebar()` reordered. Quizzes/Glossary were below the fold at 900px |
| Quiz | Select → **Check answer**; focus management; ✓/✗ markers; `radiogroup`; progress bar semantics | `renderQuizQuestion(focusTarget)` updates selection in place instead of re-rendering the page |
| Quiz badges | *Passed* (green) vs *Attempted* (amber) instead of green for any attempt | `quizBadge()` compares the best score with the 70% pass threshold |
| Dashboard | "Continue: …" button once you've started; `FINAL_EXAM_SIZE` constant | First module that isn't completed |
| Routing/a11y | Per-route page titles, focus moves to the heading, `aria-current`, `aria-expanded`, status text | `setTitle()`, `focusHeading()`, `render()` |
| Content | Lesson headings `h2`; keyboard-focusable tables; `scope` on `th` | `enhanceContent()` after render |
| Glossary | Named search and filter, live count, `type="search"` | Attributes in `renderGlossary()` |
| Motion | Reduced-motion respected by CSS and by JS scrolling | `@media (prefers-reduced-motion)`, `scrollBehavior()` |
| Theming | `color-scheme`, `accent-color`, `--border-strong`, distinct `--good` | Tokens in `styles.css`. Native radios were white on the dark theme; control borders were 1.3:1 |
| Design tokens | Type, radius, shadow and layout scales; static inline styles moved to classes; duplicated dark block and unreachable `data-theme` override removed | Rewrote `styles.css`; added `.lede`, `.cta-row.*`, `.result-*`, `.ans-*` |
| Typography | Real Plex italics; Cyrillic serif fallback for headings | Fraunces has no Cyrillic, so Ukrainian headings were falling back to Georgia |
| Mobile | Sticky glossary toolbar and scroll targets clear the header; open menu scrolls | `--header-h` token, `max-height` + `overflow-y` on the open menu |
| i18n | New strings `checkAnswer`, `ctaContinue`, `filterByCategory` in all six languages | `EN_UI` + five locale files (English is the fallback) |
| Security: routes | Crafted ids (`#/quiz/__proto__` etc.) fall back to the quiz list instead of crashing | Id validation in `renderQuizRun()`, `hasOwn()` lookups |
| Security: storage | Stored progress is rebuilt from known ids with validated values | `sanitizeProgress()` |
| Security: HTML | Lesson/callout/footer HTML goes through an allowlist | `sanitizeHTML()` using an inert `<template>` |
| Security: CSP | Strict CSP meta and `no-referrer` policy | Removed the inline script and the inline progress-bar style (width is set via the CSSOM) |
| Security: fonts | No third-party requests | Self-hosted woff2 files in `fonts/`, `fonts.css`, license notes |
| Security: hosting | Security headers for hosts that support them | `_headers` (CSP + `frame-ancestors`, nosniff, Permissions-Policy, COOP/CORP, HSTS) |
| Tests | Reproducible browser-driven checks | `tests/` (see above); every lesson × 6 locales verified lossless through the sanitizer (756 at the time, 804 now) |
| Repo hygiene | `desktop.ini` and `Thumbs.db` ignored | `.gitignore` |
| CI | GitLab pipeline: validation, the browser test suites, SAST, secret detection, Pages deploy | `.gitlab-ci.yml`; tests now exit non-zero on failure and honour `NO_SANDBOX` |

**Deliberately not changed:** the correct quiz option is the longest in 66% of questions (a content rewrite across six languages); module depth is uneven (Module 3 is much shorter than Module 5); opening a module still marks it "in progress" (*Mark complete* can now be undone, see the later changelog); the dashboard still lists every module twice (cards, then learning path); the page cannot be protected from framing on hosts that ignore `_headers` (see SECURITY.md).

## Content sources

Modules 1–6 were built from short reference articles on manual testing, test design techniques, testing types, ad hoc testing, exploratory testing, and REST API testing. Modules 5 and 6 were later expanded from two longer guides, *Exploratory Testing — Complete QA Guide* and *REST API Testing for QA — Complete Guide*. Modules 1, 2, 4 and 7–11 were further extended from *QA & Software Testing — Complete Knowledge Guide* (test levels and process, white-box coverage, the CTFL exam blueprint and ISTQB ladder, performance metrics and the test pyramid, practical security checks, risk-based test architecture, and the QA competency ladder). Module 12 was built from *AI Testing: A Research Overview for Testers*; market figures and vendor claims from that overview were left out or softened, and CT-AI v2.0 details are attributed to ISTQB's announcement. Module 7 references *ISTQB® Certified Tester Foundation Level: A Self-Study Guide, Syllabus v4.0* (Stapp, Roman & Pilaeten — Springer, 2024) for its chapter structure only; all explanations and quiz content in that module are written independently. Modules 8–11 are original content covering tools, career resources, architecture, security, and hands-on practice. Module 13 and the QA Toolkit are built from the project's own QA verification and review material: the evidence rules and report templates, the severity scale, the language pitfall lists, the read-only host commands and the host security checklist. Module 14 and the Practice Lab are original content. Module 15 takes its topics from *QA Atlas*, with the text and examples rewritten for this course.

The original source documents (Word and Markdown guides, the ISTQB PDF) aren't included (the `sources/` folder is git-ignored) in this repository — the PDF in particular is a commercially published, copyrighted book and isn't redistributed here.
