(function(){
  "use strict";

  // ---------- i18n ----------
  var EN_UI = {
    brandTagline: "Software Testing Course",
    menuButton: "Menu",
    footerText: "QA Learning Hub · a free, self-contained software testing course. Your progress stays in this browser.",
    navDashboard: "Dashboard",
    navTutorials: "Tutorials",
    navPractice: "Practice",
    navQuizzes: "Quizzes",
    navGlossary: "Glossary",
    langLabel: "Language",
    heroEyebrow: "Software Testing Course",
    homeTitle: "QA Learning Hub",
    homeIntro: "Learn software testing from your first test case to security, automation and AI systems. Read a module, practice on seeded defects, then check yourself with a quiz.",
    pathHeading: "Your learning path",
    pathIntro: "Seven stages, from the basics to technical practice. Take them in order if you're new to QA, or jump to the stage you need. The Final Exam draws on every module.",
    stage1Title: "Stage 1 · Foundations",
    stage1Desc: "The vocabulary, principles and core techniques every other module builds on.",
    stage2Title: "Stage 2 · Hands-on testing",
    stage2Desc: "Unscripted and API testing: finding the bugs scripts miss and testing below the UI.",
    stage3Title: "Stage 3 · Certification & career",
    stage3Desc: "Formalize what you know for the ISTQB® CTFL v4.0 exam, and build your toolbox and career plan.",
    stage4Title: "Stage 4 · Engineering quality at scale",
    stage4Desc: "Architecture, security and hands-on performance, UI/UX and automation work.",
    stage5Title: "Stage 5 · AI testing",
    stage5Desc: "Using AI in testing, and testing AI-based systems.",
    lessonsCount: "{n} lessons",
    quizQsCount: "{n}-question quiz",
    statModulesCompleted: "Modules completed",
    statModulesInProgress: "Modules in progress",
    statQuizzesAttempted: "Quizzes attempted",
    statGlossaryTerms: "Glossary terms",
    badgeNotStarted: "Not started",
    badgeInProgress: "In progress",
    badgeCompleted: "Completed",
    bestScoreLabel: "best {pct}%",
    ctaFinalExam: "Take the Final Exam",
    ctaBrowseGlossary: "Browse the Glossary",
    moduleWord: "MODULE",
    crumbModule: "Module",
    calloutTakeaway: "Key takeaway",
    markComplete: "Mark module as complete",
    takeModuleQuiz: "Take the Module {num} Quiz →",
    allQuizzes: "All quizzes →",
    quizzesTitle: "Quizzes",
    quizzesIntro: "Take any module quiz on its own, or mix everything together in the Final Exam. Each quiz can be retaken as many times as you like — questions and answer order shuffle on every attempt.",
    finalExamCardNum: "FINAL EXAM",
    finalExamTitle: "Mixed Final Exam",
    finalExamDesc: "{n} questions randomly drawn from all {m} modules.",
    attempted: "Attempted",
    notAttempted: "Not attempted",
    moduleQuizCardNum: "MODULE {num} QUIZ",
    quizQuestionsCount: "{n} questions covering this module.",
    questionOf: "Question {a} of {b}",
    questionLabel: "QUESTION",
    exitQuiz: "Exit quiz",
    nextQuestion: "Next question →",
    seeResults: "See results →",
    correctPrefix: "Correct. ",
    incorrectPrefix: "Not quite. ",
    resultsSuffix: "Results",
    resultsCorrectLine: "{score} of {total} correct · pass threshold {pct}%",
    passed: "Passed",
    failed: "Not yet — give it another try",
    retakeQuiz: "Retake this quiz",
    backToQuizzes: "Back to quizzes",
    reviewHeading: "Review",
    yourAnswer: "Your answer:",
    correctAnswer: "Correct answer:",
    skipped: "Skipped",
    noQuestionsAvailable: "No questions available for this quiz yet.",
    finalExamTitleLabel: "Final Exam",
    quizSuffix: "Quiz",
    glossaryTitle: "Testing Glossary",
    glossaryIntro: "{n} software testing terms and types, searchable and filterable by category.",
    searchPlaceholder: "Search terms or definitions…",
    allCategories: "All categories",
    termsCount: "{n} terms",
    noTermsMatch: "No terms match your search.",
    alsoLabel: "also:",
    checkAnswer: "Check answer",
    ctaContinue: "Continue: {title}",
    filterByCategory: "Filter by category",
    navToolkit: "Toolkit",
    ctaToolkit: "Open the QA Toolkit",
    quizListHeading: "Choose a quiz",
    markIncomplete: "Mark module as not complete",
    resetProgress: "Reset all progress",
    resetConfirm: "Click again to confirm: this clears module status and quiz scores in this browser",
    resetDone: "Progress cleared.",
    backupIntro: "Your progress is stored only in this browser. Save it to a file to move it to another browser or computer.",
    backupSave: "Save progress to a file",
    backupLoad: "Load progress from a file",
    backupLoaded: "Progress loaded and combined with what was already here.",
    backupBad: "This file can't be loaded: it isn't a progress file from this course.",
    stage6Title: "Stage 6 · Verification & reporting",
    stage6Desc: "Turn test results into evidence others can act on: findings, verdicts, code reviews and host checks.",
    toolkitTitle: "QA Toolkit",
    toolkitIntro: "Interactive helpers and reference lists that go with Module 13. Everything runs in your browser; nothing you type here is saved or sent anywhere. Severity levels, finding labels and verdict names (Critical, Confirmed, PASS WITH FINDINGS…) are standard terms and stay in English.",
    sevHeading: "Severity calculator",
    sevIntro: "Severity is impact × likelihood, each scored 1 to 5. Raise likelihood for internet exposure; lower it for localhost-only exposure or a verified compensating control, and say which adjustment you applied. Confidence is reported separately and never changes the score.",
    sevImpact: "Impact",
    sevLikelihood: "Likelihood",
    sevConfidence: "Confidence",
    impact1: "1 · Cosmetic",
    impact2: "2 · Minor loss, easy workaround",
    impact3: "3 · Harder task, has workaround",
    impact4: "4 · Major fault, hard workaround",
    impact5: "5 · Data loss, breach or blocker",
    like1: "1 · Rare",
    like2: "2 · Unlikely",
    like3: "3 · Some users, some of the time",
    like4: "4 · Likely",
    like5: "5 · Every user, every time",
    confHigh: "High · observed directly",
    confMedium: "Medium · strong indicators",
    confMediumFull: "Medium · strong indicators, benign explanation not excluded",
    confLow: "Low · weak, needs verification",
    sevConfLine: "Confidence: {conf}. Reported separately; it does not change the score.",
    sevBands: "Bands: Critical 20–25 · High 12–19 · Medium 6–11 · Low 2–5 · Info 0–1",
    statHeading: "Final status helper",
    statIntro: "The rules are checked in order and the first match decides the status. Tick everything that is true for your verification.",
    statLegend: "Which of these are true?",
    statQ1: "A Confirmed Critical or High finding exists, or a core user journey is Confirmed broken",
    statQ2: "The target was unreachable, or too little could be verified to support any conclusion",
    statQ3: "Part of the requested scope is Blocked or Not Tested, or a Suspected Critical or High finding is unresolved",
    statQ4: "Medium, Low or Informational findings remain open",
    statResult: "Final status",
    statRule: "Rule {n} of 5",
    statNote1: "State any untested scope alongside the status.",
    statNote2: "Say what was unreachable and what access or evidence is needed.",
    statNote3: "List exactly what is Blocked, Not Tested or still Suspected.",
    statNote4: "List every open finding. The whole requested scope was verified.",
    statNote5: "PASS needs the whole requested scope verified, not merely the absence of defects.",
    recHeading: "Defect record builder",
    recIntro: "Fill in what you know and the Markdown updates as you type. Use real evidence only, with secrets masked: give the location, never the value.",
    recId: "ID",
    recTitle: "Title",
    recStatus: "Status",
    recSeverity: "Severity",
    recImpact: "Impact in one line",
    recPriority: "Priority",
    recEnv: "Environment",
    recPre: "Preconditions",
    recSteps: "Steps (one per line)",
    recExpected: "Expected",
    recActual: "Actual",
    recEvidence: "Evidence",
    recRoot: "Root cause",
    recRegression: "Regression test",
    recRepro: "Reproducible",
    prio1: "P1 · fix before release",
    prio2: "P2 · fix in the current cycle",
    prio3: "P3 · schedule",
    prio4: "P4 · backlog",
    recPreview: "Markdown preview",
    recCopy: "Copy Markdown",
    recDownload: "Download .md",
    recCopied: "Copied to the clipboard.",
    recCopyFail: "Copying is not available here. Select the text in the preview and copy it by hand.",
    refHeading: "Reference library",
    refNote: "The reference lists are in English: tool names, commands and rule names are the same in every language.",
    refPitfalls: "Language-specific pitfalls",
    refPickLanguage: "Language or stack",
    refCommands: "Quick read-only commands",
    refPickOs: "Operating system",
    refCopyCommands: "Copy commands",
    refChecklist: "Host security checklist",
    refLookFor: "Look for:",
    stage7Title: "Stage 7 · Technical practice",
    stage7Desc: "SQL, DevTools, logs, Git and mobile, then automation tools: find where a defect really is, and catch it automatically next time.",
    navSearch: "Search",
    skipToContent: "Skip to content",
    ctaStart: "Start with Module 1",
    ctaPractice: "Open the Practice Lab",
    courseProgress: "Course progress: {n} of {m} modules completed",
    themeLabel: "Theme",
    themeSystem: "Auto",
    themeLight: "Light",
    themeDark: "Dark",
    tocHeading: "In this module",
    minRead: "about {n} min read",
    weakHeading: "Modules to review",
    weakIntro: "You missed questions from these modules:",
    searchTitle: "Search the course",
    searchIntro: "Find a lesson or a glossary term. Press Ctrl+K (⌘K on a Mac) to open search from any page.",
    searchField: "What are you looking for?",
    searchLessons: "Lessons ({n})",
    searchTerms: "Glossary ({n})",
    searchStart: "Type at least two characters.",
    searchCount: "Results: {n}",
    searchNone: "Nothing found. Try a shorter or a different word.",
    searchMore: "Showing the first {n}. Add a word to narrow the search.",
    practiceTitle: "Practice Lab",
    practiceIntro: "Three exercises that train the core skills: finding defects, choosing test values and reading API responses. Repeat them as often as you like.",
    bugHeading: "Bug hunt: the order form",
    bugIntro: "This form breaks its own rules in {m} places. Enter values, submit, then compare the result with the rules and decide: is it a defect?",
    bugRules: "Rules (the specification)",
    bugR1: "Name: 2 to 30 characters. Spaces at the start and end don't count.",
    bugR2: "Age: a whole number from 18 to 99.",
    bugR3: "Email: text, then @, then a domain that contains a dot, such as ann@example.com.",
    bugR4: "Quantity: a whole number from 1 to 10.",
    bugR5: "Price: 20 per item. From 5 items, 10% off the whole order.",
    bugR6: "Promo code SAVE5 (optional) takes 5 off the total. Upper and lower case are the same.",
    bugName: "Name",
    bugAge: "Age",
    bugEmail: "Email",
    bugQty: "Quantity",
    bugPromo: "Promo code",
    bugSubmit: "Submit order",
    bugAccepted: "The form says: order accepted. Total: {total}",
    bugRejected: "The form says: order rejected. Check: {fields}",
    bugAsk: "Does this result follow the rules?",
    bugReport: "No, report a defect",
    bugPass: "Yes, it's correct",
    bugNew: "Defect confirmed: {text}",
    bugKnown: "That is a defect, but you have already reported it. Try other values.",
    bugFalse: "Not a defect: this result follows every rule. A false report costs the team time, so compare with the rules once more.",
    bugMissed: "Look again: this result breaks at least one rule.",
    bugOk: "Right, this result follows the rules. Now try a value closer to a limit.",
    bugCount: "Defects found: {n} of {m}",
    bugHint: "Give me a hint",
    bugHintText: "Look more closely at rule {n}. Try values at its limits and unusual formats.",
    bugAll: "You found every defect. Next step: write one up in the QA Toolkit.",
    bugRestart: "Start over",
    bugB1: "a name made only of spaces is accepted (rule 1).",
    bugB2: "a name of exactly 30 characters is rejected (rule 1).",
    bugB3: "age 18 is rejected although it is allowed (rule 2).",
    bugB4: "an age that is not a whole number is accepted (rule 2).",
    bugB5: "an email whose domain has no dot is accepted (rule 3).",
    bugB6: "quantity 0 is accepted (rule 4).",
    bugB7: "the discount is missing at exactly 5 items (rule 5).",
    bugB8: "the promo code is ignored unless it is in upper case (rule 6).",
    bvaHeading: "Boundary value drill",
    bvaIntro: "Two-value analysis takes each boundary and its neighbor outside the range. Three-value analysis takes each boundary and both of its neighbors.",
    bvaMethod: "Method",
    bvaTwo: "Two-value analysis",
    bvaThree: "Three-value analysis",
    bvaTask: "A field accepts whole numbers from {lo} to {hi}. Which values do you test?",
    bvaInput: "Your values, separated by commas or spaces",
    bvaNext: "New range",
    bvaRight: "Correct. The full set: {v}",
    bvaMissing: "Missing values: {n}.",
    bvaExtra: "Not needed for this method: {v}.",
    bvaEmpty: "Enter whole numbers, for example 4, 5, 20.",
    scHeading: "Status code drill",
    scIntro: "Read the situation and choose the status code a well-designed REST API should return.",
    sc1: "POST /orders creates a new order.",
    sc2: "DELETE /orders/7 succeeds and the response has no body.",
    sc3: "The request has no access token, but the endpoint requires one.",
    sc4: "The token is valid, but this user's role may not delete accounts.",
    sc5: "GET /orders/999999 asks for an order that never existed.",
    sc6: "The request body is broken JSON: a closing bracket is missing.",
    sc7: "Registration with an email address that is already registered.",
    sc8: "The client sent more requests per minute than the limit allows.",
    sc9: "The request is valid, but the server code fails with an unhandled exception.",
    sc10: "The service is down for planned maintenance and says when to retry.",
    sc11: "A conditional GET with If-None-Match, and the resource has not changed.",
    sc12: "PATCH is sent to an endpoint that supports only GET.",
    scChoose: "Which status code fits?",
    scRight: "Correct: {code}",
    scWrong: "Not quite. The best fit is {code}",
    scNext: "Next situation",
    scScore: "Correct answers: {n} of {m}"
  };
  var EN_CAT_LABELS = {
    "Functional": "Functional",
    "Non-Functional": "Non-Functional",
    "Structural": "Structural",
    "Change-Related": "Change-Related",
    "Specialized": "Specialized",
    "General": "General"
  };
  var SUPPORTED_LOCALES = [
    { code: "en", label: "English" },
    { code: "uk", label: "Українська" },
    { code: "pl", label: "Polski" },
    { code: "es", label: "Español" },
    { code: "it", label: "Italiano" },
    { code: "de", label: "Deutsch" }
  ];

  window.QAHUB_LOCALES = window.QAHUB_LOCALES || {};
  window.QAHUB_LOCALES.en = {
    modules: window.QAHUB_MODULES || [],
    quizzes: window.QAHUB_QUIZZES || {},
    glossary: window.QAHUB_GLOSSARY || [],
    ui: EN_UI,
    catLabels: EN_CAT_LABELS
  };

  var LOCALE_KEY = "qahub_locale_v1";
  // Own-property check so values like "__proto__" or "constructor" (from the URL or localStorage) never resolve to inherited members.
  function hasOwn(o, k){
    return Object.prototype.hasOwnProperty.call(o, k);
  }
  function hasLocale(code){
    return hasOwn(window.QAHUB_LOCALES, code);
  }

  // ---------- HTML allowlist sanitizer ----------
  // Lesson bodies, callouts and the footer are author-written HTML rendered with innerHTML. They are trusted
  // today, but every render goes through this allowlist so a bad edit or translation contribution cannot
  // introduce script, handlers, styles, frames or unsafe links. Anything not listed is dropped.
  var SAFE_TAGS = { A:1, BR:1, CODE:1, DIV:1, EM:1, LI:1, OL:1, P:1, PRE:1, SPAN:1, STRONG:1, SUB:1, SUP:1, TABLE:1, TBODY:1, TD:1, TH:1, THEAD:1, TR:1, UL:1 };
  var SAFE_CLASSES = { "chip-list":1, "k-badge":1, "table-wrap":1, "worked-example":1 };
  function sanitizeHTML(html){
    var tpl = document.createElement("template");   // inert: nothing loads or runs while parsing
    tpl.innerHTML = html;
    (function walk(node){
      Array.prototype.slice.call(node.childNodes).forEach(function(ch){
        if(ch.nodeType === 3) return;                                   // text
        if(ch.nodeType !== 1 || !hasOwn(SAFE_TAGS, ch.tagName)){ node.removeChild(ch); return; }
        Array.prototype.slice.call(ch.attributes).forEach(function(a){
          var name = a.name.toLowerCase();
          if(name === "class"){
            var kept = a.value.split(/\s+/).filter(function(c){ return hasOwn(SAFE_CLASSES, c); }).join(" ");
            if(kept) ch.setAttribute("class", kept); else ch.removeAttribute("class");
          } else if(!(name === "href" && ch.tagName === "A")){
            ch.removeAttribute(a.name);
          }
        });
        if(ch.tagName === "A"){
          var href = ch.getAttribute("href") || "";
          if(/^https:\/\//i.test(href)){
            ch.setAttribute("target", "_blank");
            ch.setAttribute("rel", "noopener noreferrer");
          } else if(!/^#\/?[\w\/-]*$/.test(href)){
            ch.removeAttribute("href");                                 // javascript:, data:, http:, etc.
          }
        }
        walk(ch);
      });
    })(tpl.content);
    return tpl.innerHTML;
  }
  function loadLocale(){
    try{
      var v = localStorage.getItem(LOCALE_KEY);
      return v && hasLocale(v) ? v : "en";
    }catch(e){ return "en"; }
  }
  function saveLocale(code){
    try{ localStorage.setItem(LOCALE_KEY, code); }catch(e){}
  }
  var currentLocale = loadLocale();

  function LD(){ return window.QAHUB_LOCALES[currentLocale] || window.QAHUB_LOCALES.en; }
  function t(key){
    var ld = LD();
    var v = ld.ui && ld.ui[key] != null ? ld.ui[key] : window.QAHUB_LOCALES.en.ui[key];
    return v != null ? v : key;
  }
  function tf(key, vars){
    var s = t(key);
    return s.replace(/\{(\w+)\}/g, function(_, k){ return (vars && vars[k] != null) ? vars[k] : ""; });
  }
  function catLabel(code){
    var ld = LD();
    return (ld.catLabels && ld.catLabels[code]) || code;
  }
  function curModules(){ return LD().modules || []; }
  function curGlossary(){ return LD().glossary || []; }
  function curQuizzes(){ return LD().quizzes || {}; }
  function availableLocales(){
    return SUPPORTED_LOCALES.filter(function(l){ return !!window.QAHUB_LOCALES[l.code]; });
  }
  function applyStaticStrings(){
    document.documentElement.setAttribute("lang", currentLocale);
    var tagline = document.getElementById("qh-brand-tagline");
    if(tagline) tagline.textContent = t("brandTagline");
    var menuBtn = document.getElementById("qh-menu-btn");
    if(menuBtn) menuBtn.textContent = t("menuButton");
    var navEl = document.getElementById("qh-sidebar-inner");
    if(navEl) navEl.setAttribute("aria-label", t("navTutorials"));
    var skip = document.getElementById("qh-skip");
    if(skip) skip.textContent = t("skipToContent");
    var footer = document.getElementById("qh-footer");
    if(footer) footer.innerHTML = sanitizeHTML(t("footerText"));
  }
  function setLocale(code){
    if(!hasLocale(code)) return;
    currentLocale = code;
    saveLocale(code);
    quizState = null;
    applyStaticStrings();
    render();
  }

  var PRACTICE = window.QAHUB_PRACTICE;
  var PASS_THRESHOLD = 0.7;
  var FINAL_EXAM_SIZE = 20;

  // ---------- Progress persistence (per-viewer convenience only) ----------
  var STORAGE_KEY = "qahub_progress_v1";
  var VALID_STATUSES = { "not-started":1, "in-progress":1, "completed":1 };
  function isObj(o){ return !!o && typeof o === "object" && !Array.isArray(o); }
  // localStorage is attacker-writable (another script on the origin, a shared browser, DevTools), so stored
  // progress is never trusted: it is rebuilt from known module/quiz ids with validated values only.
  function emptyProgress(){ return { modules:{}, quizzes:{}, practice:{ bugs:[] } }; }
  function sanitizeProgress(p){
    var clean = emptyProgress();
    if(!isObj(p)) return clean;
    var mods = window.QAHUB_MODULES || [];
    mods.forEach(function(m){
      var rec = isObj(p.modules) && hasOwn(p.modules, m.id) ? p.modules[m.id] : null;
      if(isObj(rec) && typeof rec.status === "string" && hasOwn(VALID_STATUSES, rec.status)) clean.modules[m.id] = { status: rec.status };
    });
    ["final"].concat(mods.map(function(m){ return m.id; })).forEach(function(k){
      var rec = isObj(p.quizzes) && hasOwn(p.quizzes, k) ? p.quizzes[k] : null;
      if(isObj(rec) && typeof rec.best === "number" && isFinite(rec.best) && rec.best >= 0 && rec.best <= 100) clean.quizzes[k] = { best: Math.round(rec.best) };
    });
    var bugs = isObj(p.practice) && Array.isArray(p.practice.bugs) ? p.practice.bugs : [];
    clean.practice.bugs = PRACTICE.BUG_IDS.filter(function(id){ return bugs.indexOf(id) !== -1; });
    return clean;
  }
  function loadProgress(){
    try{
      var raw = localStorage.getItem(STORAGE_KEY);
      return sanitizeProgress(raw ? JSON.parse(raw) : null);
    }catch(e){ return emptyProgress(); }
  }
  function saveProgress(p){
    try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); }catch(e){}
  }
  var progress = loadProgress();
  function moduleStatus(id){
    var s = progress.modules[id] && progress.modules[id].status;
    return s && hasOwn(VALID_STATUSES, s) ? s : "not-started";
  }
  function setModuleStatus(id, status){
    progress.modules[id] = progress.modules[id] || {};
    progress.modules[id].status = status;
    saveProgress(progress);
  }
  function touchModule(id){
    if(moduleStatus(id) === "not-started"){ setModuleStatus(id, "in-progress"); }
  }
  function bestScore(quizId){
    var q = progress.quizzes[quizId];
    return q ? q.best : null;
  }
  function recordScore(quizId, pct){
    progress.quizzes[quizId] = progress.quizzes[quizId] || {};
    if(progress.quizzes[quizId].best == null || pct > progress.quizzes[quizId].best){
      progress.quizzes[quizId].best = pct;
    }
    saveProgress(progress);
  }

  // ---------- Progress backup ----------
  // A progress file is untrusted input, like localStorage: it is size-limited, must name this course, and goes through sanitizeProgress().
  var BACKUP_APP = "qa-learning-hub", BACKUP_MAX_BYTES = 100000;
  function backupText(){ return JSON.stringify({ app: BACKUP_APP, version: 1, progress: progress }, null, 2); }
  function readBackup(text){
    var d;
    try{ d = JSON.parse(text); }catch(e){ return null; }
    return isObj(d) && hasOwn(d, "app") && d.app === BACKUP_APP && hasOwn(d, "progress") && isObj(d.progress) ? sanitizeProgress(d.progress) : null;
  }
  // Loading never loses anything: the further status, the better score and every found defect are kept.
  function mergeProgress(add){
    Object.keys(add.modules).forEach(function(id){
      if(add.modules[id].status === "completed" || moduleStatus(id) === "not-started") progress.modules[id] = add.modules[id];
    });
    Object.keys(add.quizzes).forEach(function(id){
      if(bestScore(id) == null || add.quizzes[id].best > bestScore(id)) progress.quizzes[id] = add.quizzes[id];
    });
    progress.practice.bugs = PRACTICE.BUG_IDS.filter(function(id){ return progress.practice.bugs.indexOf(id) !== -1 || add.practice.bugs.indexOf(id) !== -1; });
    saveProgress(progress);
  }

  // ---------- helpers ----------
  function esc(s){
    return String(s).replace(/[&<>"']/g, function(c){
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
    });
  }
  function pad2(n){ return (n < 10 ? "0" : "") + n; }
  function shuffle(arr){
    var a = arr.slice();
    for(var i=a.length-1;i>0;i--){
      var j = Math.floor(Math.random()*(i+1));
      var tmp=a[i]; a[i]=a[j]; a[j]=tmp;
    }
    return a;
  }
  var APP_NAME = "QA Learning Hub";
  function setTitle(part){
    document.title = part ? part + " · " + APP_NAME : APP_NAME;
  }
  function scrollBehavior(){
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  }
  // Scrolls to a section and moves focus to its heading, so keyboard and screen-reader users continue from there.
  function goToSection(target, behavior){
    if(!target) return;
    target.scrollIntoView({behavior:behavior || scrollBehavior(), block:"start"});
    var h = target.querySelector("h2, h3");
    if(h){ h.setAttribute("tabindex", "-1"); h.focus({preventScroll:true}); }
  }
  function bindAnchorScroll(selector){
    root.querySelectorAll(selector).forEach(function(a){
      a.addEventListener("click", function(e){
        if(e.ctrlKey || e.metaKey || e.shiftKey) return;   // let "open in new tab" work
        e.preventDefault();
        goToSection(document.getElementById(a.getAttribute("data-target") || a.getAttribute("href").slice(1)));
        if(a.hasAttribute("data-target")) history.replaceState(null, "", a.getAttribute("href"));   // keeps the address shareable
      });
    });
  }
  // Text of an HTML fragment, parsed in an inert template (used for search and reading time).
  function plainText(html){
    var tpl = document.createElement("template");
    tpl.innerHTML = html.replace(/<\/(p|li|td|th|tr|pre|div)>/g, " $&");
    return tpl.content.textContent.replace(/\s+/g, " ").trim();
  }
  // Best-score badge: green only when the pass threshold was met, otherwise a neutral "attempted".
  function quizBadge(score){
    if(score == null) return '<span class="badge not-started">'+esc(t("notAttempted"))+'</span>';
    if(score/100 >= PASS_THRESHOLD) return '<span class="badge completed">'+esc(t("passed"))+'</span>';
    return '<span class="badge in-progress">'+esc(t("attempted"))+'</span>';
  }
  function moduleById(id){
    var MODULES = curModules();
    for(var i=0;i<MODULES.length;i++) if(MODULES[i].id===id) return MODULES[i];
    return null;
  }

  var root = document.getElementById("qh-app");

  // ---------- Sidebar ----------
  function renderSidebar(activeRoute){
    var wrap = document.getElementById("qh-sidebar-inner");
    var MODULES = curModules();
    var html = "";
    // Order: search, the frequent destinations, then the modules; language and theme stay in view at the bottom.
    var searchActive = activeRoute === "search";
    html += '<a class="nav-search'+(searchActive?' active':'')+'" href="#/search"'+(searchActive?' aria-current="page"':'')+'><span>'+esc(t("navSearch"))+'</span><kbd aria-hidden="true">'+(IS_MAC?"⌘K":"Ctrl K")+'</kbd></a>';
    html += '<div class="nav-group">';
    html += navLink("#/home", t("navDashboard"), activeRoute==="home", null);
    html += navLink("#/practice", t("navPractice"), activeRoute==="practice", null);
    html += navLink("#/quiz", t("navQuizzes"), activeRoute==="quiz-picker", null);
    html += navLink("#/glossary", t("navGlossary"), activeRoute==="glossary", null);
    html += navLink("#/toolkit", t("navToolkit"), activeRoute==="toolkit", null);
    html += '</div>';
    html += '<div class="nav-group"><div class="nav-label">'+esc(t("navTutorials"))+'</div>';
    MODULES.forEach(function(m){
      var status = moduleStatus(m.id);
      var dotClass = status === "completed" ? "done" : (status === "in-progress" ? "progress" : "");
      var statusText = status === "completed" ? t("badgeCompleted") : (status === "in-progress" ? t("badgeInProgress") : "");
      var isActive = activeRoute === "module:" + m.id;
      html += '<a class="nav-link'+(isActive?' active':'')+'" href="#/module/'+esc(m.id)+'"'+(isActive?' aria-current="page"':'')+'><span class="num">'+esc(m.num)+'</span><span>'+esc(m.title)+'</span><span class="status-dot '+dotClass+'" aria-hidden="true"></span>'+(statusText?'<span class="sr-only">'+esc(statusText)+'</span>':'')+'</a>';
    });
    html += '</div>';
    html += '<div class="nav-settings"><select id="qh-lang-select" class="filter-select" aria-label="'+esc(t("langLabel"))+'">';
    availableLocales().forEach(function(l){
      html += '<option value="'+l.code+'" '+(l.code===currentLocale?'selected':'')+'>'+esc(l.label)+'</option>';
    });
    html += '</select>';
    html += '<select id="qh-theme-select" class="filter-select" aria-label="'+esc(t("themeLabel"))+'">';
    [["system","themeSystem"],["light","themeLight"],["dark","themeDark"]].forEach(function(m){
      html += '<option value="'+m[0]+'"'+(window.QAHUB_THEME.get()===m[0]?' selected':'')+'>'+esc(t(m[1]))+'</option>';
    });
    html += '</select></div>';
    wrap.innerHTML = html;
    document.getElementById("qh-theme-select").addEventListener("change", function(e){ window.QAHUB_THEME.set(e.target.value); });
    var langSelect = document.getElementById("qh-lang-select");
    if(langSelect) langSelect.addEventListener("change", function(e){ setLocale(e.target.value); });
  }
  var IS_MAC = /Mac|iPhone|iPad/.test(navigator.platform || "");
  function navLink(href, label, active, num){
    return '<a class="nav-link'+(active?' active':'')+'" href="'+href+'"'+(active?' aria-current="page"':'')+'>'+(num!=null?'<span class="num">'+num+'</span>':'')+'<span>'+esc(label)+'</span></a>';
  }

  // ---------- Router ----------
  function parseRoute(){
    var h = location.hash.replace(/^#\/?/, "");
    var parts = h.split("/").filter(Boolean);
    if(parts.length === 0) return { name:"home" };
    if(parts[0] === "module" && parts[1]) return { name:"module", id: parts[1], lesson: /^\d{1,3}$/.test(parts[2] || "") ? parseInt(parts[2], 10) : 0 };
    if(parts[0] === "quiz" && parts[1] === "final") return { name:"quiz-run", id:"final" };
    if(parts[0] === "quiz" && parts[1]) return { name:"quiz-run", id: parts[1] };
    if(parts[0] === "quiz") return { name:"quiz-picker" };
    if(parts[0] === "glossary") return { name:"glossary" };
    if(parts[0] === "toolkit") return { name:"toolkit" };
    if(parts[0] === "practice") return { name:"practice" };
    if(parts[0] === "search") return { name:"search" };
    return { name:"home" };
  }

  function render(){
    var route = parseRoute();
    var activeKey = route.name === "module" ? "module:"+route.id :
      (route.name === "quiz-picker" || route.name === "quiz-run" ? "quiz-picker" :
      (route.name === "glossary" ? "glossary" :
      (["toolkit","practice","search"].indexOf(route.name) !== -1 ? route.name : "home")));
    renderSidebar(activeKey);
    document.getElementById("qh-sidebar").classList.remove("open");
    document.getElementById("qh-menu-btn").setAttribute("aria-expanded", "false");
    if(tocObserver){ tocObserver.disconnect(); tocObserver = null; }
    window.scrollTo(0,0);
    if(route.name === "home") renderHome();
    else if(route.name === "module") renderModule(route.id);
    else if(route.name === "quiz-picker") renderQuizPicker();
    else if(route.name === "quiz-run") renderQuizRun(route.id);
    else if(route.name === "glossary") renderGlossary();
    else if(route.name === "toolkit") renderToolkit();
    else if(route.name === "practice") renderPractice();
    else if(route.name === "search") renderSearch();
    else renderHome();
    // Keyboard and screen-reader users land on the new page's heading (skipped on first load).
    var lesson = route.name === "module" && route.lesson ? document.getElementById("lesson-" + (route.lesson - 1)) : null;
    if(lesson) goToSection(lesson, "auto");
    else if(rendered && route.name !== "quiz-run" && route.name !== "search") focusHeading();
    rendered = true;
  }
  var rendered = false;
  var tocObserver = null;
  function focusHeading(){
    var h = root.querySelector("h1, h2");
    if(h){ h.setAttribute("tabindex", "-1"); h.focus({preventScroll:true}); }
  }
  // Scrollable tables become keyboard-reachable regions; header cells get a scope for screen readers.
  function enhanceContent(){
    root.querySelectorAll(".table-wrap").forEach(function(w){
      var lesson = w.closest(".lesson");
      var heading = lesson && lesson.querySelector("h2, h3");
      w.setAttribute("tabindex", "0");
      w.setAttribute("role", "region");
      if(heading) w.setAttribute("aria-label", heading.textContent);
    });
    root.querySelectorAll("th:not([scope])").forEach(function(th){ th.setAttribute("scope", "col"); });
    // A table that does not fit shows each row as a card (see fitTables). The cells carry their column name for that,
    // and the roles keep it a table for screen readers, which would otherwise lose it along with the table layout.
    root.querySelectorAll(".table-wrap table").forEach(function(tb){
      var names = [].map.call(tb.querySelectorAll("thead th"), function(th){ return th.textContent.trim(); });
      [["thead, tbody", "rowgroup"], ["tr", "row"], ["th", "columnheader"], ["td", "cell"]].forEach(function(p){
        tb.querySelectorAll(p[0]).forEach(function(e){ e.setAttribute("role", p[1]); });
      });
      tb.setAttribute("role", "table");
      tb.querySelectorAll("tbody tr").forEach(function(tr){ [].forEach.call(tr.cells, function(td, i){ td.setAttribute("data-label", names[i] || ""); }); });
    });
    fitTables();
  }
  // Cards instead of columns when a table would need sideways scrolling, or has three or more columns in a phone's width.
  function fitTables(){
    root.querySelectorAll(".table-wrap table").forEach(function(tb){
      var w = tb.parentNode;
      tb.classList.remove("stack");
      tb.classList.toggle("stack", w.scrollWidth > w.clientWidth || (w.clientWidth < 480 && tb.querySelectorAll("thead th").length > 2));
    });
  }

  // ---------- Home / Dashboard ----------
  function renderHome(){
    var MODULES = curModules();
    var GLOSSARY = curGlossary();
    var completed = MODULES.filter(function(m){ return moduleStatus(m.id)==="completed"; }).length;
    var inProgress = MODULES.filter(function(m){ return moduleStatus(m.id)==="in-progress"; }).length;
    var quizzesTaken = Object.keys(progress.quizzes).length;
    var html = '';
    setTitle("");
    html += '<div class="hero-eyebrow">'+esc(t("heroEyebrow"))+'</div>';
    html += '<h1>'+esc(t("homeTitle"))+'</h1>';
    html += '<p class="lede">'+esc(t("homeIntro"))+'</p>';
    // One clear next step: the first module, or the first one (in course order) that isn't completed yet.
    var started = completed > 0 || inProgress > 0;
    var resume = MODULES.filter(function(m){ return moduleStatus(m.id) !== "completed"; })[0];
    html += '<div class="cta-row tight left continue-row">';
    if(resume) html += '<a class="btn" href="#/module/'+esc(resume.id)+'">'+esc(started ? tf("ctaContinue",{title:resume.title}) : t("ctaStart"))+' &rarr;</a>';
    else html += '<a class="btn" href="#/quiz/final">'+esc(t("ctaFinalExam"))+' &rarr;</a>';
    html += '<a class="btn secondary" href="#/practice">'+esc(t("ctaPractice"))+'</a>';
    html += '</div>';
    var progressLabel = tf("courseProgress",{n:completed,m:MODULES.length});
    html += '<div class="progress-bar course-progress" role="progressbar" aria-label="'+esc(progressLabel)+'" aria-valuemin="0" aria-valuemax="'+MODULES.length+'" aria-valuenow="'+completed+'"><div id="qh-course-bar"></div></div>';
    html += '<div class="stat-row">';
    html += statTile(completed+" / "+MODULES.length, t("statModulesCompleted"));
    html += statTile(inProgress, t("statModulesInProgress"));
    html += statTile(quizzesTaken, t("statQuizzesAttempted"));
    html += statTile(GLOSSARY.length, t("statGlossaryTerms"));
    html += '</div>';
    html += renderLearningPath(MODULES);
    html += '<div class="cta-row wide">';
    html += '<a class="btn" href="#/quiz/final">'+esc(t("ctaFinalExam"))+'</a>';
    html += '<a class="btn secondary" href="#/glossary">'+esc(t("ctaBrowseGlossary"))+'</a>';
    html += '<a class="btn secondary" href="#/toolkit">'+esc(t("ctaToolkit"))+'</a>';
    html += '</div>';
    // Progress lives only in this browser, so the learner needs a way to clear it (two-step: no blocking dialog).
    var hasProgress = started || quizzesTaken > 0 || progress.practice.bugs.length > 0;
    if(hasProgress){
      html += '<div class="cta-row tight"><button class="btn ghost" id="qh-reset" type="button">'+esc(t("resetProgress"))+'</button></div>';
    }
    html += '<p class="reset-note" id="qh-reset-note" role="status" aria-live="polite"></p>';
    html += '<div class="backup" id="qh-backup"><p class="reset-note">'+esc(t("backupIntro"))+'</p><div class="cta-row tight">';
    if(hasProgress) html += '<button class="btn ghost" id="qh-backup-save" type="button">'+esc(t("backupSave"))+'</button>';
    html += '<button class="btn ghost" id="qh-backup-load" type="button">'+esc(t("backupLoad"))+'</button>';
    html += '<input type="file" id="qh-backup-file" accept=".json,application/json" aria-label="'+esc(t("backupLoad"))+'" hidden></div>';
    html += '<p class="reset-note" id="qh-backup-note" role="status" aria-live="polite"></p></div>';
    root.innerHTML = html;
    bindBackup();
    document.getElementById("qh-course-bar").style.width = Math.round(completed / MODULES.length * 100) + "%";
    var resetBtn = document.getElementById("qh-reset");
    if(resetBtn){
      var armed = false;
      resetBtn.addEventListener("click", function(){
        if(!armed){
          armed = true;
          resetBtn.textContent = t("resetConfirm");
          return;
        }
        progress = emptyProgress();
        saveProgress(progress);
        renderSidebar("home");
        renderHome();
        focusHeading();
        // Set after the render so the (new) live region announces the message.
        setTimeout(function(){
          var n = document.getElementById("qh-reset-note");
          if(n) n.textContent = t("resetDone");
        }, 60);
      });
      resetBtn.addEventListener("blur", function(){
        if(armed){ armed = false; resetBtn.textContent = t("resetProgress"); }
      });
    }
  }
  function bindBackup(){
    var save = document.getElementById("qh-backup-save"), load = document.getElementById("qh-backup-load"), file = document.getElementById("qh-backup-file");
    if(save) save.addEventListener("click", function(){ downloadText("qa-learning-hub-progress.json", backupText(), "application/json"); });
    load.addEventListener("click", function(){ file.click(); });
    file.addEventListener("change", function(){
      var f = file.files[0];
      if(!f) return;
      (f.size > BACKUP_MAX_BYTES ? Promise.resolve("") : f.text()).catch(function(){ return ""; }).then(function(text){
        var add = readBackup(text);
        if(parseRoute().name !== "home") return;   // the learner has left the dashboard in the meantime
        if(add){ mergeProgress(add); renderSidebar("home"); renderHome(); }
        document.getElementById("qh-backup-file").value = "";   // lets the same file be chosen again
        document.getElementById("qh-backup-load").focus({preventScroll:true});
        setTimeout(function(){
          var n = document.getElementById("qh-backup-note");
          if(n) n.textContent = t(add ? "backupLoaded" : "backupBad");
        }, 60);
      });
    });
  }
  var PATH_STAGES = [[1,2,3],[4,5,6],[7,8],[9,10,11],[12],[13],[14,15]];
  // The dashboard's only module list: cards grouped by stage, so nothing appears twice.
  function renderLearningPath(MODULES){
    var html = '<h2 class="h2-section">'+esc(t("pathHeading"))+'</h2>';
    html += '<p class="lede">'+esc(t("pathIntro"))+'</p>';
    PATH_STAGES.forEach(function(nums, i){
      html += '<section class="path-stage" aria-labelledby="qh-stage-'+(i+1)+'"><h3 id="qh-stage-'+(i+1)+'">'+esc(t("stage"+(i+1)+"Title"))+'</h3>';
      html += '<p class="path-stage-desc">'+esc(t("stage"+(i+1)+"Desc"))+'</p><div class="dashboard-grid">';
      nums.forEach(function(num){
        var m = MODULES.filter(function(x){ return x.num === num; })[0];
        if(m) html += moduleCard(m);
      });
      html += '</div></section>';
    });
    return html;
  }
  function moduleCard(m){
    var status = moduleStatus(m.id), qScore = bestScore(m.id);
    var label = status === "not-started" ? t("badgeNotStarted") : (status === "in-progress" ? t("badgeInProgress") : t("badgeCompleted"));
    return '<a class="card" href="#/module/'+esc(m.id)+'"><span class="card-num">'+esc(t("moduleWord"))+' '+pad2(m.num)+' · '+esc(tf("lessonsCount",{n:m.lessons.length}))+'</span>' +
      '<h4>'+esc(m.title)+'</h4><p>'+esc(m.summary)+'</p>' +
      '<div class="card-foot"><span class="badge '+status+'">'+esc(label)+'</span>'+(qScore!=null?'<span class="score-pill">'+esc(tf("bestScoreLabel",{pct:qScore}))+'</span>':'')+'</div></a>';
  }
  function statTile(num, label){
    return '<div class="stat-tile"><div class="stat-num">'+esc(num)+'</div><div class="stat-label">'+esc(label)+'</div></div>';
  }

  // ---------- Module page ----------
  function renderModule(id){
    var m = moduleById(id);
    if(!m){ renderSidebar("home"); renderHome(); return; }
    touchModule(id);
    renderSidebar("module:"+id);
    var MODULES = curModules();
    var idx = MODULES.indexOf(m);
    var prev = MODULES[idx-1], next = MODULES[idx+1];
    var html = '';
    html += '<div class="crumb"><a href="#/home">'+esc(t("navDashboard"))+'</a> / '+esc(t("crumbModule"))+' '+m.num+'</div>';
    setTitle(m.title);
    html += '<h1>'+esc(m.title)+'</h1>';
    var quizLen = (curQuizzes()[m.id] || []).length;
    html += '<p class="module-meta">'+[tf("lessonsCount",{n:m.lessons.length}), tf("minRead",{n:readingMinutes(m)}), tf("quizQsCount",{n:quizLen})].map(esc).join(" · ")+'</p>';
    if(m.overview){
      html += '<p class="lede">'+esc(m.overview)+'</p>';
    }
    html += '<div class="callout"><div class="eyebrow">'+esc(t("calloutTakeaway"))+'</div><p>'+esc(m.takeaway)+'</p></div>';
    if(m.callout){
      html += '<div class="callout reading"><div class="eyebrow">'+esc(m.callout.label)+'</div><p>'+sanitizeHTML(m.callout.body)+'</p></div>';
    }
    html += '<div class="module-layout"><nav class="toc" aria-label="'+esc(t("tocHeading"))+'"><details id="qh-toc"><summary>'+esc(t("tocHeading"))+'</summary><ol>';
    m.lessons.forEach(function(l, i){
      html += '<li><a href="#/module/'+esc(m.id)+'/'+(i+1)+'" data-target="lesson-'+i+'">'+esc(l.h)+'</a></li>';
    });
    html += '</ol></details></nav><div class="module-body">';
    m.lessons.forEach(function(l, i){
      html += '<section class="lesson" id="lesson-'+i+'"><h2>'+esc(l.h)+'</h2>'+sanitizeHTML(l.body)+'</section>';
    });
    var status = moduleStatus(id);
    html += '</div></div><div class="cta-row stack">';
    if(status !== "completed"){
      html += '<button class="btn secondary" id="qh-mark-complete" type="button">'+esc(t("markComplete"))+'</button>';
    } else {
      html += '<span class="badge completed">'+esc(t("badgeCompleted"))+'</span>';
      html += '<button class="btn ghost" id="qh-mark-incomplete" type="button">'+esc(t("markIncomplete"))+'</button>';
    }
    html += '<a class="btn" href="#/quiz/'+m.id+'">'+esc(tf("takeModuleQuiz",{num:m.num}))+'</a>';
    html += '</div>';
    html += '<div class="cta-row split">';
    html += prev ? '<a class="btn ghost" href="#/module/'+esc(prev.id)+'">&larr; '+esc(prev.title)+'</a>' : '<span></span>';
    html += next ? '<a class="btn ghost" href="#/module/'+esc(next.id)+'">'+esc(next.title)+' &rarr;</a>' : '<a class="btn ghost" href="#/quiz">'+esc(t("allQuizzes"))+'</a>';
    html += '</div>';
    root.innerHTML = html;
    enhanceContent();
    bindAnchorScroll(".toc a");
    setUpToc();
    // Completion is a toggle, and focus follows the control that replaces the one just used.
    var btn = document.getElementById("qh-mark-complete");
    if(btn) btn.addEventListener("click", function(){
      setModuleStatus(id, "completed");
      renderModule(id);
      var undo = document.getElementById("qh-mark-incomplete");
      if(undo) undo.focus({preventScroll:true});
    });
    var undoBtn = document.getElementById("qh-mark-incomplete");
    if(undoBtn) undoBtn.addEventListener("click", function(){
      setModuleStatus(id, "in-progress");
      renderModule(id);
      var again = document.getElementById("qh-mark-complete");
      if(again) again.focus({preventScroll:true});
    });
  }

  function readingMinutes(m){
    var words = m.lessons.reduce(function(n, l){ return n + plainText(l.body).split(" ").length; }, 0);
    return Math.max(1, Math.round(words / 200));
  }
  // Contents list: always open beside the lessons on wide screens, collapsed above them on narrow ones; marks the lesson in view.
  var wideLayout = window.matchMedia("(min-width: 1180px)");
  function syncToc(){
    var toc = document.getElementById("qh-toc");
    if(toc) toc.open = wideLayout.matches;
  }
  wideLayout.addEventListener("change", syncToc);
  function setUpToc(){
    syncToc();
    if(tocObserver) tocObserver.disconnect();
    if(!window.IntersectionObserver) return;
    var visible = {};
    var links = root.querySelectorAll(".toc a");
    tocObserver = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ visible[e.target.id] = e.isIntersecting; });
      var current = null;
      links.forEach(function(a){ if(!current && visible[a.getAttribute("data-target")]) current = a; });
      if(!current) return;
      links.forEach(function(a){ if(a === current) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
    }, { rootMargin: "-80px 0px -60% 0px" });
    root.querySelectorAll(".lesson").forEach(function(l){ tocObserver.observe(l); });
  }

  // ---------- Quiz picker ----------
  function renderQuizPicker(){
    var MODULES = curModules();
    var QUIZZES = curQuizzes();
    var html = '';
    html += '<div class="crumb"><a href="#/home">'+esc(t("navDashboard"))+'</a> / '+esc(t("quizzesTitle"))+'</div>';
    setTitle(t("quizzesTitle"));
    html += '<h1>'+esc(t("quizzesTitle"))+'</h1>';
    html += '<p class="lede">'+esc(t("quizzesIntro"))+'</p>';
    html += '<h2 class="sr-only">'+esc(t("quizListHeading"))+'</h2>';   // keeps the heading order h1 > h2 > h3 for the cards
    html += '<div class="quiz-picker-grid">';
    html += '<a class="card final-card" href="#/quiz/final">';
    html += '<span class="card-num">'+esc(t("finalExamCardNum"))+'</span><h3>'+esc(t("finalExamTitle"))+'</h3><p>'+esc(tf("finalExamDesc",{n:FINAL_EXAM_SIZE,m:MODULES.length}))+'</p>';
    var fb = bestScore("final");
    html += '<div class="card-foot">'+quizBadge(fb)+(fb!=null?'<span class="score-pill">'+esc(tf("bestScoreLabel",{pct:fb}))+'</span>':'')+'</div>';
    html += '</a>';
    MODULES.forEach(function(m){
      var qs = QUIZZES[m.id] || [];
      var sc = bestScore(m.id);
      html += '<a class="card" href="#/quiz/'+esc(m.id)+'">';
      html += '<span class="card-num">'+esc(tf("moduleQuizCardNum",{num:pad2(m.num)}))+'</span><h3>'+esc(m.title)+'</h3><p>'+esc(tf("quizQuestionsCount",{n:qs.length}))+'</p>';
      html += '<div class="card-foot">'+quizBadge(sc)+(sc!=null?'<span class="score-pill">'+esc(tf("bestScoreLabel",{pct:sc}))+'</span>':'')+'</div>';
      html += '</a>';
    });
    html += '</div>';
    root.innerHTML = html;
  }

  // ---------- Quiz run ----------
  var quizState = null;
  function buildQuizQuestions(quizId){
    var MODULES = curModules();
    var QUIZZES = curQuizzes();
    if(quizId === "final"){
      // Stratified draw: one random question from every module first, so the exam always covers the whole course
      // (a plain shuffle of the pooled bank left a module out of most exams, and the small modules almost never appeared).
      // The remaining slots are filled at random from what is left.
      var firsts = [], rest = [];
      MODULES.forEach(function(m){
        var bank = shuffle((QUIZZES[m.id]||[]).map(function(q){ return Object.assign({}, q, { source: m.title, sourceId: m.id }); }));
        if(bank.length) firsts.push(bank.shift());
        rest = rest.concat(bank);
      });
      firsts = shuffle(firsts).slice(0, FINAL_EXAM_SIZE);
      var extra = shuffle(rest).slice(0, Math.max(0, FINAL_EXAM_SIZE - firsts.length));
      return shuffle(firsts.concat(extra));
    }
    var qs = hasOwn(QUIZZES, quizId) && Array.isArray(QUIZZES[quizId]) ? QUIZZES[quizId] : [];
    return shuffle(qs);
  }
  function prepQuestion(q){
    var opts = q.options.map(function(text, i){ return { text: text, isCorrect: i === q.correct }; });
    opts = shuffle(opts);
    return { q: q.q, explain: q.explain, source: q.source, sourceId: q.sourceId, options: opts, selectedIndex: null, answeredIndex: null };
  }
  function renderQuizRun(quizId){
    // Only "final" and real module ids are quizzes; anything else in the URL falls back to the picker.
    if(quizId !== "final" && !moduleById(quizId)){ renderQuizPicker(); return; }
    var mod = moduleById(quizId);
    var title = quizId === "final" ? t("finalExamTitleLabel") : (mod ? mod.title + " " + t("quizSuffix") : t("quizzesTitle"));
    var rawQs = buildQuizQuestions(quizId);
    if(rawQs.length === 0){
      root.innerHTML = '<p>'+esc(t("noQuestionsAvailable"))+'</p>';
      return;
    }
    quizState = {
      quizId: quizId,
      title: title,
      questions: rawQs.map(prepQuestion),
      current: 0,
      score: 0
    };
    renderQuizQuestion("question");
  }
  // focusTarget: "question" moves focus to the question text (new question), "next" to the Next button (after checking).
  function renderQuizQuestion(focusTarget){
    var st = quizState;
    var total = st.questions.length;
    var q = st.questions[st.current];
    var answered = q.answeredIndex != null;
    var html = '';
    setTitle(st.title);
    html += '<div class="crumb"><a href="#/home">'+esc(t("navDashboard"))+'</a> / <a href="#/quiz">'+esc(t("quizzesTitle"))+'</a> / '+esc(st.title)+'</div>';
    html += '<div class="quiz-meta"><h2>'+esc(st.title)+'</h2><span class="score-pill">'+esc(tf("questionOf",{a:st.current+1,b:total}))+'</span></div>';
    html += '<div class="progress-bar" role="progressbar" aria-label="'+esc(tf("questionOf",{a:st.current+1,b:total}))+'" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+st.current+'"><div id="qh-pbar"></div></div>';
    html += '<div class="q-card">';
    html += '<div class="q-num">'+esc(t("questionLabel"))+' '+(st.current+1)+(q.source?' &middot; '+esc(q.source):'')+'</div>';
    html += '<div class="q-text" id="qh-qtext" tabindex="-1">'+esc(q.q)+'</div>';
    html += '<div id="qh-opts" role="radiogroup" aria-labelledby="qh-qtext">';
    q.options.forEach(function(o, i){
      var cls = "opt";
      var srNote = "";
      if(answered){
        cls += " disabled";
        if(o.isCorrect){ cls += " correct"; srNote = t("correctAnswer"); }
        else if(i === q.answeredIndex){ cls += " incorrect"; srNote = t("yourAnswer"); }
      } else if(q.selectedIndex === i){
        cls += " selected";
      }
      var checked = answered ? q.answeredIndex === i : q.selectedIndex === i;
      html += '<label class="'+cls+'" data-i="'+i+'"><input type="radio" name="qh-opt" value="'+i+'"'+(answered?' disabled':'')+(checked?' checked':'')+'/>'+(srNote?'<span class="sr-only">'+esc(srNote)+' </span>':'')+'<span>'+esc(o.text)+'</span></label>';
    });
    html += '</div>';
    if(answered){
      var wasCorrect = q.options[q.answeredIndex].isCorrect;
      html += '<div class="explain '+(wasCorrect?'correct-note':'incorrect-note')+'" id="qh-explain"><strong>'+esc(wasCorrect?t("correctPrefix"):t("incorrectPrefix"))+'</strong>'+esc(q.explain)+'</div>';
    }
    html += '</div>';
    html += '<div class="quiz-nav">';
    html += '<a class="btn ghost" href="#/quiz">'+esc(t("exitQuiz"))+'</a>';
    if(answered){
      html += '<button class="btn" id="qh-next" type="button" aria-describedby="qh-explain">'+esc(st.current+1 < total ? t("nextQuestion") : t("seeResults"))+'</button>';
    } else {
      html += '<button class="btn" id="qh-check" type="button"'+(q.selectedIndex==null?' disabled':'')+'>'+esc(t("checkAnswer"))+'</button>';
    }
    html += '</div>';
    root.innerHTML = html;
    // Width is set through the CSSOM (not a style attribute) so the CSP can forbid inline styles.
    document.getElementById("qh-pbar").style.width = Math.round((st.current)/total*100) + "%";

    // Selecting only marks a choice (in place, so keyboard focus and arrow-key navigation survive);
    // the answer is committed by "Check answer", so a stray click or arrow key can't lock in a mistake.
    var checkBtn = document.getElementById("qh-check");
    if(!answered){
      root.querySelectorAll('#qh-opts input').forEach(function(input){
        input.addEventListener("change", function(){
          q.selectedIndex = parseInt(input.value, 10);
          root.querySelectorAll('#qh-opts .opt').forEach(function(l){
            l.classList.toggle("selected", parseInt(l.getAttribute("data-i"), 10) === q.selectedIndex);
          });
          if(checkBtn) checkBtn.disabled = false;
        });
      });
      if(checkBtn) checkBtn.addEventListener("click", function(){
        if(q.selectedIndex == null) return;
        q.answeredIndex = q.selectedIndex;
        if(q.options[q.answeredIndex].isCorrect) st.score++;
        renderQuizQuestion("next");
      });
    }
    var nextBtn = document.getElementById("qh-next");
    if(nextBtn) nextBtn.addEventListener("click", function(){
      if(st.current + 1 < total){
        st.current++;
        window.scrollTo(0,0);
        renderQuizQuestion("question");
      } else {
        renderQuizResults();
      }
    });
    var focusEl = focusTarget === "next" ? nextBtn : (focusTarget === "question" ? document.getElementById("qh-qtext") : null);
    if(focusEl) focusEl.focus({preventScroll:true});
  }
  function renderQuizResults(){
    var st = quizState;
    var total = st.questions.length;
    var pct = Math.round((st.score/total)*100);
    var passed = pct/100 >= PASS_THRESHOLD;
    recordScore(st.quizId, pct);
    var html = '';
    html += '<div class="crumb"><a href="#/home">'+esc(t("navDashboard"))+'</a> / <a href="#/quiz">'+esc(t("quizzesTitle"))+'</a> / '+esc(st.title)+' '+esc(t("resultsSuffix"))+'</div>';
    setTitle(st.title + " " + t("resultsSuffix"));
    html += '<h1 class="sr-only" id="qh-result-h">'+esc(st.title)+' '+esc(t("resultsSuffix"))+'</h1>';
    html += '<div class="result-hero">';
    html += '<div class="result-kicker">'+esc(st.title)+'</div>';
    html += '<div class="result-score">'+pct+'%</div>';
    html += '<p class="result-line">'+esc(tf("resultsCorrectLine",{score:st.score,total:total,pct:Math.round(PASS_THRESHOLD*100)}))+'</p>';
    html += '<p class="result-verdict '+(passed?'result-pass':'result-fail')+'">'+esc(passed?t("passed"):t("failed"))+'</p>';
    html += '<div class="cta-row tight">';
    html += '<button class="btn" id="qh-retry">'+esc(t("retakeQuiz"))+'</button>';
    html += '<a class="btn secondary" href="#/quiz">'+esc(t("backToQuizzes"))+'</a>';
    html += '</div></div>';
    // Final Exam only: where to go next, one link per module with a wrong answer.
    var weak = [];
    st.questions.forEach(function(q){
      if(q.sourceId && !(q.answeredIndex != null && q.options[q.answeredIndex].isCorrect) && weak.indexOf(q.sourceId) === -1) weak.push(q.sourceId);
    });
    if(weak.length){
      html += '<section class="tool" id="qh-weak"><h2>'+esc(t("weakHeading"))+'</h2><p>'+esc(t("weakIntro"))+'</p><ul>';
      curModules().forEach(function(m){
        if(weak.indexOf(m.id) !== -1) html += '<li><a href="#/module/'+esc(m.id)+'">'+esc(t("crumbModule"))+' '+esc(m.num)+' — '+esc(m.title)+'</a></li>';
      });
      html += '</ul></section>';
    }
    html += '<h2>'+esc(t("reviewHeading"))+'</h2>';
    st.questions.forEach(function(q, i){
      var correctOpt = q.options.filter(function(o){return o.isCorrect;})[0];
      var userOpt = q.answeredIndex!=null ? q.options[q.answeredIndex] : null;
      var wasCorrect = userOpt && userOpt.isCorrect;
      html += '<div class="lesson review-item">';
      html += '<div class="q-num">'+esc(t("questionLabel"))+' '+(i+1)+(q.source?' &middot; '+esc(q.source):'')+'</div>';
      html += '<h3>'+esc(q.q)+'</h3>';
      html += '<p><strong>'+esc(t("yourAnswer"))+'</strong> <span class="'+(wasCorrect?'ans-good':'ans-bad')+'">'+(userOpt?esc(userOpt.text):esc(t("skipped")))+'</span></p>';
      if(!wasCorrect) html += '<p><strong>'+esc(t("correctAnswer"))+'</strong> <span class="ans-good">'+esc(correctOpt.text)+'</span></p>';
      html += '<div class="explain">'+esc(q.explain)+'</div>';
      html += '</div>';
    });
    root.innerHTML = html;
    var resultH = document.getElementById("qh-result-h");
    if(resultH){ resultH.setAttribute("tabindex", "-1"); resultH.focus({preventScroll:true}); }
    document.getElementById("qh-retry").addEventListener("click", function(){
      renderQuizRun(st.quizId);
    });
  }

  // ---------- Glossary ----------
  var glossaryState = { query:"", cat:"all" };
  var GLOSSARY_CATS = ["Functional","Non-Functional","Structural","Change-Related","Specialized","General"];
  function renderGlossary(){
    var GLOSSARY = curGlossary();
    var html = '';
    html += '<div class="crumb"><a href="#/home">'+esc(t("navDashboard"))+'</a> / '+esc(t("navGlossary"))+'</div>';
    setTitle(t("glossaryTitle"));
    html += '<h1>'+esc(t("glossaryTitle"))+'</h1>';
    html += '<p class="lede">'+esc(tf("glossaryIntro",{n:GLOSSARY.length}))+'</p>';
    html += '<div class="glossary-toolbar" role="search">';
    html += '<input class="search-input" id="qh-search" type="search" aria-label="'+esc(t("searchPlaceholder").replace(/…$/, ""))+'" placeholder="'+esc(t("searchPlaceholder"))+'" value="'+esc(glossaryState.query)+'" />';
    html += '<select class="filter-select" id="qh-filter" aria-label="'+esc(t("filterByCategory"))+'">';
    ["all"].concat(GLOSSARY_CATS).forEach(function(c){
      html += '<option value="'+c+'" '+(glossaryState.cat===c?'selected':'')+'>'+(c==="all"?esc(t("allCategories")):esc(catLabel(c)))+'</option>';
    });
    html += '</select>';
    html += '</div>';
    html += '<div id="qh-az"></div>';
    html += '<div id="qh-count" class="glossary-count" role="status" aria-live="polite"></div>';
    html += '<div id="qh-gloss-list"></div>';
    root.innerHTML = html;

    document.getElementById("qh-search").addEventListener("input", function(e){
      glossaryState.query = e.target.value;
      renderGlossaryList();
    });
    document.getElementById("qh-filter").addEventListener("change", function(e){
      glossaryState.cat = e.target.value;
      renderGlossaryList();
    });
    renderGlossaryList();
  }
  function highlight(text, query){
    if(!query) return esc(text);
    var idx = text.toLowerCase().indexOf(query.toLowerCase());
    if(idx === -1) return esc(text);
    return esc(text.slice(0,idx)) + "<mark>" + esc(text.slice(idx, idx+query.length)) + "</mark>" + esc(text.slice(idx+query.length));
  }
  function renderGlossaryList(){
    var GLOSSARY = curGlossary();
    var q = glossaryState.query.trim().toLowerCase();
    var cat = glossaryState.cat;
    var filtered = GLOSSARY.filter(function(g){
      if(cat !== "all" && g.cat !== cat) return false;
      if(!q) return true;
      if(g.term.toLowerCase().indexOf(q) !== -1) return true;
      if(g.def.toLowerCase().indexOf(q) !== -1) return true;
      if(g.aliases && g.aliases.some(function(a){ return a.toLowerCase().indexOf(q) !== -1; })) return true;
      return false;
    });
    filtered.sort(function(a,b){ return a.term.localeCompare(b.term, currentLocale); });

    document.getElementById("qh-count").textContent = tf("termsCount", {n: filtered.length});

    // A-Z jump (only when not searching, to keep anchors meaningful) — derived from the actual
    // term set so it works for any alphabet (Cyrillic, accented Latin, etc.), not just A-Z.
    var azWrap = document.getElementById("qh-az");
    var lettersPresent = {};
    filtered.forEach(function(g){ lettersPresent[g.term[0].toLocaleUpperCase(currentLocale)] = true; });
    var letters = Object.keys(lettersPresent).sort(function(a,b){ return a.localeCompare(b, currentLocale); });
    var az = "";
    letters.forEach(function(letter){
      az += '<a href="#gl-'+encodeURIComponent(letter)+'">'+esc(letter)+'</a>';
    });
    azWrap.innerHTML = '<div class="az-jump">'+az+'</div>';
    // Scroll in place instead of changing location.hash, which the router would treat as an unknown route.
    azWrap.querySelectorAll("a").forEach(function(a){
      a.addEventListener("click", function(e){
        e.preventDefault();
        var target = document.getElementById(a.getAttribute("href").slice(1));
        if(target) target.scrollIntoView({behavior:scrollBehavior(), block:"start"});
      });
    });

    var listWrap = document.getElementById("qh-gloss-list");
    if(filtered.length === 0){
      listWrap.innerHTML = '<div class="empty-state">'+esc(t("noTermsMatch"))+'</div>';
      return;
    }
    var html = "";
    var lastLetter = null;
    filtered.forEach(function(g){
      var letter = g.term[0].toLocaleUpperCase(currentLocale);
      if(letter !== lastLetter){
        html += '<div class="gloss-section-label" id="gl-'+encodeURIComponent(letter)+'">'+esc(letter)+'</div>';
        lastLetter = letter;
      }
      html += '<div class="gloss-entry">';
      html += '<div class="gloss-term"><strong>'+highlight(g.term, q)+'</strong><span class="cat-tag">'+esc(catLabel(g.cat))+'</span>';
      if(g.aliases && g.aliases.length) html += '<span class="gloss-alias">'+esc(t("alsoLabel"))+' '+g.aliases.map(esc).join(", ")+'</span>';
      html += '</div>';
      html += '<p class="gloss-def">'+highlight(g.def, q)+'</p>';
      html += '</div>';
    });
    listWrap.innerHTML = html;
  }

  // ---------- Course search ----------
  var SEARCH_LIMIT = 30;
  var searchState = { query: "" };
  var searchCache = {};
  function searchIndex(){
    if(searchCache[currentLocale]) return searchCache[currentLocale];
    var items = [];
    curModules().forEach(function(m){
      m.lessons.forEach(function(l, i){
        items.push({ kind: "lesson", title: l.h, text: plainText(l.body), where: t("crumbModule") + " " + m.num + " · " + m.title, href: "#/module/" + m.id + "/" + (i + 1) });
      });
    });
    curGlossary().forEach(function(g){
      items.push({ kind: "term", title: g.term, text: g.def, where: (g.aliases || []).join(", "), href: "#/glossary" });
    });
    items.forEach(function(it){
      it.titleLow = (it.title + " " + (it.kind === "term" ? it.where : "")).toLowerCase();
      it.textLow = it.text.toLowerCase();
    });
    return (searchCache[currentLocale] = items);
  }
  // Every word must occur; matches in the title come before matches in the text.
  function searchCourse(query){
    var words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return searchIndex().filter(function(it){
      return words.every(function(w){ return it.titleLow.indexOf(w) !== -1 || it.textLow.indexOf(w) !== -1; });
    }).map(function(it, i){
      return { it: it, i: i, rank: words.every(function(w){ return it.titleLow.indexOf(w) !== -1; }) ? 0 : 1 };
    }).sort(function(a, b){ return a.rank - b.rank || a.i - b.i; }).map(function(x){ return x.it; });
  }
  function snippet(it, word){
    var at = it.textLow.indexOf(word), start = at > 60 ? it.text.lastIndexOf(" ", at - 50) + 1 : 0;
    var more = start + 190 < it.text.length;
    var end = more ? Math.max(it.text.lastIndexOf(" ", start + 190), at + word.length) : it.text.length;
    return (start ? "… " : "") + highlight(it.text.slice(start, end), word) + (more ? " …" : "");
  }
  function renderSearch(){
    setTitle(t("searchTitle"));
    var html = '<div class="crumb"><a href="#/home">'+esc(t("navDashboard"))+'</a> / '+esc(t("navSearch"))+'</div>';
    html += '<h1>'+esc(t("searchTitle"))+'</h1><p class="lede">'+esc(t("searchIntro"))+'</p>';
    html += '<div role="search" class="field wide"><label for="qh-course-search">'+esc(t("searchField"))+'</label>';
    html += '<input class="search-input" id="qh-course-search" type="search" autocomplete="off" value="'+esc(searchState.query)+'"></div>';
    html += '<p class="glossary-count" id="qh-search-count" role="status" aria-live="polite"></p><div id="qh-search-out"></div>';
    root.innerHTML = html;
    var input = document.getElementById("qh-course-search");
    input.addEventListener("input", function(){ searchState.query = input.value; renderSearchResults(); });
    renderSearchResults();
    input.focus({preventScroll:true});
    input.select();
  }
  function renderSearchResults(){
    var q = searchState.query.trim(), out = document.getElementById("qh-search-out"), count = document.getElementById("qh-search-count");
    if(q.length < 2){ count.textContent = t("searchStart"); out.innerHTML = ""; return; }
    var hits = searchCourse(q), word = q.toLowerCase().split(/\s+/)[0];
    count.textContent = hits.length ? tf("searchCount", { n: hits.length }) : t("searchNone");
    var html = "";
    [["lesson", "searchLessons"], ["term", "searchTerms"]].forEach(function(g){
      var list = hits.filter(function(it){ return it.kind === g[0]; });
      if(!list.length) return;
      html += '<section class="search-group"><h2>'+esc(tf(g[1], { n: list.length }))+'</h2>';
      if(list.length > SEARCH_LIMIT) html += '<p class="tool-legend">'+esc(tf("searchMore", { n: SEARCH_LIMIT }))+'</p>';
      html += '<ul class="search-results">';
      list.slice(0, SEARCH_LIMIT).forEach(function(it){
        html += '<li><a href="'+esc(it.href)+'"'+(it.kind === "term" ? ' data-term="'+esc(it.title)+'"' : '')+'>'+highlight(it.title, word)+'</a>';
        html += (it.where ? '<div class="search-where">'+esc(it.where)+'</div>' : '')+'<p>'+snippet(it, word)+'</p></li>';
      });
      html += '</ul></section>';
    });
    out.innerHTML = html;
    // A glossary hit opens the glossary already filtered to that term.
    out.querySelectorAll("a[data-term]").forEach(function(a){
      a.addEventListener("click", function(){ glossaryState = { query: a.getAttribute("data-term"), cat: "all" }; });
    });
  }

  // ---------- Practice Lab ----------
  // The rules of each exercise live in practice.js; this part only renders. Learner input is written back through esc() or textContent.
  var BUG_FIELDS = [["name", "bugName", "Ann Lee"], ["age", "bugAge", "30"], ["email", "bugEmail", "ann@example.com"], ["qty", "bugQty", "1"], ["promo", "bugPromo", ""]];
  function renderPractice(){
    setTitle(t("practiceTitle"));
    var total = PRACTICE.BUG_IDS.length, h = "";
    h += '<div class="crumb"><a href="#/home">'+esc(t("navDashboard"))+'</a> / '+esc(t("practiceTitle"))+'</div>';
    h += '<h1>'+esc(t("practiceTitle"))+'</h1><p class="lede">'+esc(t("practiceIntro"))+'</p>';
    h += '<nav class="lesson-nav" aria-label="'+esc(t("practiceTitle"))+'">';
    [["pl-bug", "bugHeading"], ["pl-bva", "bvaHeading"], ["pl-sc", "scHeading"]].forEach(function(p){
      h += '<a class="lesson-pill" href="#'+p[0]+'">'+esc(t(p[1]))+'</a>';
    });
    h += '</nav>';

    // 1. Bug hunt
    h += '<section class="tool" id="pl-bug" aria-labelledby="pl-bug-h"><h2 id="pl-bug-h">'+esc(t("bugHeading"))+'</h2>';
    h += '<p>'+esc(tf("bugIntro", { m: total }))+'</p><div class="record-grid"><div><h3 class="first">'+esc(t("bugRules"))+'</h3><ol class="rules">';
    for(var r = 1; r <= 6; r++) h += '<li>'+esc(t("bugR" + r))+'</li>';
    h += '</ol></div><form id="pl-bug-form" novalidate autocomplete="off">';
    BUG_FIELDS.forEach(function(f){
      h += fieldHTML("pl-bug-" + f[0], t(f[1]), '<input type="text" id="pl-bug-'+f[0]+'" value="'+esc(f[2])+'" autocomplete="off" spellcheck="false">');
    });
    h += '<button class="btn" type="submit">'+esc(t("bugSubmit"))+'</button></form></div>';
    h += '<div id="pl-bug-result" role="status" aria-live="polite"></div>';
    h += '<div class="cta-row tight left" id="pl-bug-verdict" hidden><button class="btn" type="button" id="pl-bug-report">'+esc(t("bugReport"))+'</button><button class="btn secondary" type="button" id="pl-bug-pass">'+esc(t("bugPass"))+'</button></div>';
    h += '<p class="tool-status" id="pl-bug-msg" role="status" aria-live="polite"></p>';
    h += '<h3 id="pl-bug-count"></h3><ul id="pl-bug-list"></ul>';
    h += '<div class="cta-row tight left"><button class="btn ghost" type="button" id="pl-bug-hint">'+esc(t("bugHint"))+'</button><button class="btn ghost" type="button" id="pl-bug-reset">'+esc(t("bugRestart"))+'</button></div></section>';

    // 2. Boundary values
    h += '<section class="tool" id="pl-bva" aria-labelledby="pl-bva-h"><h2 id="pl-bva-h">'+esc(t("bvaHeading"))+'</h2><p>'+esc(t("bvaIntro"))+'</p>';
    h += fieldHTML("pl-bva-method", t("bvaMethod"), '<select id="pl-bva-method">'+listOptions([["two", t("bvaTwo")], ["three", t("bvaThree")]], "two")+'</select>');
    h += '<p class="task" id="pl-bva-task" role="status" aria-live="polite"></p><form id="pl-bva-form" novalidate>';
    h += fieldHTML("pl-bva-input", t("bvaInput"), '<input type="text" id="pl-bva-input" autocomplete="off">');
    h += '<div class="cta-row tight left"><button class="btn" type="submit">'+esc(t("checkAnswer"))+'</button><button class="btn secondary" type="button" id="pl-bva-next">'+esc(t("bvaNext"))+'</button></div></form>';
    h += '<p class="tool-status" id="pl-bva-msg" role="status" aria-live="polite"></p></section>';

    // 3. Status codes
    h += '<section class="tool" id="pl-sc" aria-labelledby="pl-sc-h"><h2 id="pl-sc-h">'+esc(t("scHeading"))+'</h2><p>'+esc(t("scIntro"))+'</p>';
    h += '<p class="task" id="pl-sc-task" tabindex="-1"></p><div class="code-options" id="pl-sc-opts" role="group" aria-label="'+esc(t("scChoose"))+'"></div>';
    h += '<p class="tool-status" id="pl-sc-msg" role="status" aria-live="polite"></p>';
    h += '<div class="cta-row tight left"><button class="btn" type="button" id="pl-sc-next" hidden>'+esc(t("scNext"))+'</button></div><p class="tool-legend" id="pl-sc-score"></p></section>';
    root.innerHTML = h;
    bindAnchorScroll(".lesson-pill");
    setUpBugHunt(total);
    setUpBoundaryDrill();
    setUpStatusDrill();
  }
  function byId(id){ return document.getElementById(id); }
  function setUpBugHunt(total){
    var last = null, msg = byId("pl-bug-msg");
    function capitalize(s){ return s.charAt(0).toLocaleUpperCase(currentLocale) + s.slice(1); }
    function showFound(){
      var found = progress.practice.bugs;
      byId("pl-bug-count").textContent = tf("bugCount", { n: found.length, m: total });
      byId("pl-bug-list").innerHTML = found.map(function(id){ return "<li>" + esc(capitalize(t("bug" + id))) + "</li>"; }).join("");
      byId("pl-bug-hint").disabled = found.length === total;
    }
    function verdict(isReport){
      var fresh = last.bugs.filter(function(id){ return progress.practice.bugs.indexOf(id) === -1; });
      if(!isReport) msg.textContent = last.bugs.length ? t("bugMissed") : t("bugOk");
      else if(!last.bugs.length) msg.textContent = t("bugFalse");
      else if(!fresh.length) msg.textContent = t("bugKnown");
      else {
        progress.practice.bugs = PRACTICE.BUG_IDS.filter(function(id){ return fresh.indexOf(id) !== -1 || progress.practice.bugs.indexOf(id) !== -1; });
        saveProgress(progress);
        msg.textContent = fresh.map(function(id){ return tf("bugNew", { text: t("bug" + id) }); }).join(" ") + (progress.practice.bugs.length === total ? " " + t("bugAll") : "");
        showFound();
      }
    }
    byId("pl-bug-form").addEventListener("submit", function(e){
      e.preventDefault();
      var input = {};
      BUG_FIELDS.forEach(function(f){ input[f[0]] = byId("pl-bug-" + f[0]).value; });
      last = PRACTICE.judge(input);
      var names = BUG_FIELDS.filter(function(f){ return last.fields.indexOf(f[0]) !== -1; }).map(function(f){ return t(f[1]); }).join(", ");
      byId("pl-bug-result").innerHTML = '<div class="result-box"><p class="result-main">' + esc(last.accepted ? tf("bugAccepted", { total: last.total.toFixed(2) }) : tf("bugRejected", { fields: names })) +
        '</p><p class="result-note">' + esc(t("bugAsk")) + "</p></div>";
      byId("pl-bug-verdict").hidden = false;
      msg.textContent = "";
    });
    byId("pl-bug-report").addEventListener("click", function(){ verdict(true); });
    byId("pl-bug-pass").addEventListener("click", function(){ verdict(false); });
    byId("pl-bug-hint").addEventListener("click", function(){
      var next = PRACTICE.BUG_IDS.filter(function(id){ return progress.practice.bugs.indexOf(id) === -1; })[0];
      if(next) msg.textContent = tf("bugHintText", { n: PRACTICE.BUG_RULE[next] });
    });
    byId("pl-bug-reset").addEventListener("click", function(){
      progress.practice.bugs = [];
      saveProgress(progress);
      renderPractice();
      byId("pl-bug-name").focus();
    });
    showFound();
  }
  function setUpBoundaryDrill(){
    var range = null, msg = byId("pl-bva-msg"), input = byId("pl-bva-input");
    function next(){
      var lo = 1 + Math.floor(Math.random() * 50);
      range = { lo: lo, hi: lo + 5 + Math.floor(Math.random() * 95) };
      byId("pl-bva-task").textContent = tf("bvaTask", range);
      input.value = ""; msg.textContent = "";
    }
    byId("pl-bva-form").addEventListener("submit", function(e){
      e.preventDefault();
      var r = PRACTICE.checkBoundary(input.value, range.lo, range.hi, byId("pl-bva-method").value);
      if(!r.valid) msg.textContent = t("bvaEmpty");
      else if(r.ok) msg.textContent = tf("bvaRight", { v: r.want.join(", ") });
      else msg.textContent = [r.missing.length ? tf("bvaMissing", { n: r.missing.length }) : "", r.extra.length ? tf("bvaExtra", { v: r.extra.join(", ") }) : ""].filter(Boolean).join(" ");
    });
    byId("pl-bva-method").addEventListener("change", function(){ msg.textContent = ""; });
    byId("pl-bva-next").addEventListener("click", function(){ next(); input.focus(); });
    next();
  }
  function setUpStatusDrill(){
    var queue = [], item = null, right = 0, done = 0, nextBtn = byId("pl-sc-next");
    function codeName(c){ return c + " " + PRACTICE.STATUS_TEXT[c]; }
    function next(moveFocus){
      if(!queue.length) queue = shuffle(PRACTICE.STATUS_ITEMS);
      item = queue.pop();
      byId("pl-sc-task").textContent = t("sc" + item.n);
      byId("pl-sc-msg").textContent = "";
      nextBtn.hidden = true;
      byId("pl-sc-opts").innerHTML = item.options.map(function(c){ return '<button class="btn secondary" type="button" data-code="'+c+'">'+esc(codeName(c))+'</button>'; }).join("");
      byId("pl-sc-opts").querySelectorAll("button").forEach(function(b){ b.addEventListener("click", function(){ answer(parseInt(b.getAttribute("data-code"), 10)); }); });
      byId("pl-sc-score").textContent = tf("scScore", { n: right, m: done });
      if(moveFocus) byId("pl-sc-task").focus({preventScroll:true});
    }
    function answer(code){
      var ok = code === item.code;
      done++; if(ok) right++;
      byId("pl-sc-opts").querySelectorAll("button").forEach(function(b){
        var c = parseInt(b.getAttribute("data-code"), 10);
        b.disabled = true;
        if(c === item.code) b.classList.add("is-right"); else if(c === code) b.classList.add("is-wrong");
      });
      byId("pl-sc-msg").textContent = tf(ok ? "scRight" : "scWrong", { code: codeName(item.code) });
      byId("pl-sc-score").textContent = tf("scScore", { n: right, m: done });
      nextBtn.hidden = false;
      nextBtn.focus({preventScroll:true});
    }
    nextBtn.addEventListener("click", function(){ next(true); });
    next(false);
  }

  // ---------- Toolkit ----------
  // Interactive helpers (severity, final status, defect record) plus English reference lists from data/toolkit.js.
  // Everything the learner types is read with .value and written back with textContent or esc(); none of it reaches innerHTML raw.
  var SEV_BANDS = [["Critical", 20], ["High", 12], ["Medium", 6], ["Low", 2], ["Info", 0]];
  function severityBand(score){
    for(var i = 0; i < SEV_BANDS.length; i++) if(score >= SEV_BANDS[i][1]) return SEV_BANDS[i][0];
    return "Info";
  }
  // Decision rules, evaluated in order; the first true condition decides. The last entry is the fall-through.
  var FINAL_STATUSES = ["FAIL", "NOT ENOUGH EVIDENCE", "PARTIALLY VERIFIED", "PASS WITH FINDINGS", "PASS"];
  var STATUS_PILL = ["critical", "info", "high", "low", "good"];
  function finalStatusIndex(flags){
    for(var i = 0; i < flags.length; i++) if(flags[i]) return i;
    return flags.length;
  }
  // Text with `code` spans -> escaped HTML. Only the backtick spans become <code>.
  function codeText(s){
    return String(s).split("`").map(function(part, i){ return i % 2 ? "<code>" + esc(part) + "</code>" : esc(part); }).join("");
  }
  function numOptions(prefix, selected){
    var o = "";
    for(var n = 1; n <= 5; n++) o += '<option value="' + n + '"' + (n === selected ? " selected" : "") + ">" + esc(t(prefix + n)) + "</option>";
    return o;
  }
  function listOptions(pairs, selected){
    return pairs.map(function(p){ return '<option value="' + esc(p[0]) + '"' + (p[0] === selected ? " selected" : "") + ">" + esc(p[1]) + "</option>"; }).join("");
  }
  function fieldHTML(id, label, control, wide){
    return '<div class="field' + (wide ? " wide" : "") + '"><label for="' + id + '">' + esc(label) + "</label>" + control + "</div>";
  }
  function recordMarkdown(v){
    function cell(s, fallback){
      s = String(s == null ? "" : s).replace(/\r/g, "").trim();
      if(!s) return fallback || "(not provided)";
      return s.replace(/\|/g, "\\|").replace(/\n+/g, "<br>");
    }
    var steps = String(v.steps || "").split(/\r?\n/).map(function(l){ return l.replace(/^\s*(?:\d+[.)]|[-*])\s*/, "").trim(); })
      .filter(Boolean).map(function(l, i){ return (i + 1) + ". " + l.replace(/\|/g, "\\|"); }).join("<br>");
    var impact = String(v.impact || "").trim();
    var rows = [
      ["ID", cell(v.id)], ["Title", cell(String(v.title || "").replace(/\s+/g, " "))], ["Status", v.status],
      ["Severity", v.severity + (impact ? " — " + cell(impact) : "")], ["Priority", v.priority],
      ["Environment", cell(v.env)], ["Preconditions", cell(v.pre)], ["Steps", steps || "(not provided)"],
      ["Expected", cell(v.expected)], ["Actual", cell(v.actual)], ["Evidence", cell(v.evidence)],
      ["Root cause", cell(v.root, "Not determined")], ["Regression test", cell(v.regression)], ["Reproducible", v.repro]
    ];
    var heading = [String(v.id || "").trim(), String(v.title || "").trim()].filter(Boolean).join(" — ").replace(/\s+/g, " ") || "Defect record";
    return "## " + heading + "\n\n| Field | Value |\n| --- | --- |\n" + rows.map(function(r){ return "| " + r[0] + " | " + r[1] + " |"; }).join("\n") + "\n";
  }
  function downloadText(name, text, type){
    var url = URL.createObjectURL(new Blob([text], { type: (type || "text/markdown") + ";charset=utf-8" }));
    var a = document.createElement("a");
    a.href = url; a.download = name; a.rel = "noopener";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function(){ URL.revokeObjectURL(url); }, 1000);
  }
  // Clipboard API where available (secure contexts), otherwise select-and-copy; done(ok) reports the outcome.
  function copyText(text, node, done){
    function fallback(){
      var ok = false;
      try{
        var r = document.createRange(); r.selectNodeContents(node);
        var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
        ok = !!(document.execCommand && document.execCommand("copy"));
      }catch(e){ ok = false; }
      done(ok);
    }
    if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function(){ done(true); }, fallback);
    else fallback();
  }
  function pitfallHTML(entry){
    return entry.groups.map(function(g){
      return "<h4>" + esc(g.label) + "</h4><ul>" + g.items.map(function(it){ return "<li>" + codeText(it) + "</li>"; }).join("") + "</ul>";
    }).join("");
  }
  function commandsText(entry){
    return entry.items.map(function(it){ return it.cmd + (it.note ? "   # " + it.note.replace(/`/g, "") : ""); }).join("\n");
  }
  function renderToolkit(){
    var tk = window.QAHUB_TOOLKIT || { pitfalls: [], commands: [], checklist: [], commandsBefore: [], commandsAfter: [], checklistReporting: [] };
    var h = "";
    setTitle(t("toolkitTitle"));
    h += '<div class="crumb"><a href="#/home">' + esc(t("navDashboard")) + "</a> / " + esc(t("toolkitTitle")) + "</div>";
    h += "<h1>" + esc(t("toolkitTitle")) + "</h1>";
    h += '<p class="lede">' + esc(t("toolkitIntro")) + "</p>";
    h += '<nav class="lesson-nav" aria-label="' + esc(t("toolkitTitle")) + '">';
    [["tk-sev", "sevHeading"], ["tk-stat", "statHeading"], ["tk-rec", "recHeading"], ["tk-ref", "refHeading"]].forEach(function(p){
      h += '<a class="lesson-pill" href="#' + p[0] + '">' + esc(t(p[1])) + "</a>";
    });
    h += "</nav>";

    // 1. Severity calculator
    h += '<section class="tool" id="tk-sev" aria-labelledby="tk-sev-h"><h2 id="tk-sev-h">' + esc(t("sevHeading")) + "</h2>";
    h += "<p>" + esc(t("sevIntro")) + "</p>";
    h += '<div class="field-row">';
    h += fieldHTML("tk-impact", t("sevImpact"), '<select id="tk-impact">' + numOptions("impact", 3) + "</select>");
    h += fieldHTML("tk-like", t("sevLikelihood"), '<select id="tk-like">' + numOptions("like", 3) + "</select>");
    h += fieldHTML("tk-conf", t("sevConfidence"), '<select id="tk-conf">' + listOptions([["confHigh", t("confHigh")], ["confMedium", t("confMedium")], ["confLow", t("confLow")]], "confMedium") + "</select>");
    h += "</div>";
    h += '<div class="result-box" id="tk-sev-out" role="status" aria-live="polite"></div>';
    h += '<p class="tool-legend">' + esc(t("sevBands")) + "</p></section>";

    // 2. Final status helper
    h += '<section class="tool" id="tk-stat" aria-labelledby="tk-stat-h"><h2 id="tk-stat-h">' + esc(t("statHeading")) + "</h2>";
    h += "<p>" + esc(t("statIntro")) + "</p>";
    h += "<fieldset><legend>" + esc(t("statLegend")) + "</legend>";
    for(var q = 1; q <= 4; q++){
      h += '<label class="check"><input type="checkbox" id="tk-q' + q + '"><span>' + esc(t("statQ" + q)) + "</span></label>";
    }
    h += "</fieldset>";
    h += '<div class="result-box" id="tk-stat-out" role="status" aria-live="polite"></div></section>';

    // 3. Defect record builder
    h += '<section class="tool" id="tk-rec" aria-labelledby="tk-rec-h"><h2 id="tk-rec-h">' + esc(t("recHeading")) + "</h2>";
    h += "<p>" + esc(t("recIntro")) + "</p>";
    h += '<div class="record-grid"><div class="record-form">';
    h += '<div class="field-row">' + fieldHTML("tk-rec-id", t("recId"), '<input type="text" id="tk-rec-id" value="QA-001" autocomplete="off">') +
      fieldHTML("tk-rec-status", t("recStatus"), '<select id="tk-rec-status">' + listOptions([["Confirmed", "Confirmed"], ["Suspected", "Suspected"]], "Confirmed") + "</select>") + "</div>";
    h += fieldHTML("tk-rec-title", t("recTitle"), '<textarea class="grow" id="tk-rec-title" rows="1" autocomplete="off"></textarea>', true);
    h += '<div class="field-row">' + fieldHTML("tk-rec-severity", t("recSeverity"), '<select id="tk-rec-severity">' + listOptions([["Critical", "Critical"], ["High", "High"], ["Medium", "Medium"], ["Low", "Low"], ["Informational", "Informational"]], "Medium") + "</select>") +
      fieldHTML("tk-rec-priority", t("recPriority"), '<select id="tk-rec-priority">' + listOptions([["P1", t("prio1")], ["P2", t("prio2")], ["P3", t("prio3")], ["P4", t("prio4")]], "P2") + "</select>") + "</div>";
    h += fieldHTML("tk-rec-impact", t("recImpact"), '<textarea class="grow" id="tk-rec-impact" rows="1" autocomplete="off"></textarea>', true);
    h += fieldHTML("tk-rec-env", t("recEnv"), '<textarea class="grow" id="tk-rec-env" rows="1" autocomplete="off"></textarea>', true);
    h += fieldHTML("tk-rec-pre", t("recPre"), '<textarea class="grow" id="tk-rec-pre" rows="1" autocomplete="off"></textarea>', true);
    h += fieldHTML("tk-rec-steps", t("recSteps"), '<textarea class="grow" id="tk-rec-steps" rows="4"></textarea>', true);
    h += fieldHTML("tk-rec-expected", t("recExpected"), '<textarea class="grow" id="tk-rec-expected" rows="2"></textarea>', true);
    h += fieldHTML("tk-rec-actual", t("recActual"), '<textarea class="grow" id="tk-rec-actual" rows="2"></textarea>', true);
    h += fieldHTML("tk-rec-evidence", t("recEvidence"), '<textarea class="grow" id="tk-rec-evidence" rows="3"></textarea>', true);
    h += fieldHTML("tk-rec-root", t("recRoot"), '<textarea class="grow" id="tk-rec-root" rows="1" placeholder="Not determined" autocomplete="off"></textarea>', true);
    h += fieldHTML("tk-rec-regression", t("recRegression"), '<textarea class="grow" id="tk-rec-regression" rows="2"></textarea>', true);
    h += fieldHTML("tk-rec-repro", t("recRepro"), '<select id="tk-rec-repro">' + listOptions([["Always", "Always"], ["Intermittent", "Intermittent"], ["Not reproduced", "Not reproduced"]], "Always") + "</select>", true);
    h += '</div><div class="record-out"><h3>' + esc(t("recPreview")) + "</h3>";
    h += '<pre id="tk-rec-pre-out" tabindex="0" aria-label="' + esc(t("recPreview")) + '"><code id="tk-rec-md"></code></pre>';
    h += '<div class="cta-row tight left"><button class="btn" id="tk-rec-copy" type="button">' + esc(t("recCopy")) + '</button>' +
      '<button class="btn secondary" id="tk-rec-download" type="button">' + esc(t("recDownload")) + "</button></div>";
    h += '<p class="tool-status" id="tk-rec-status-msg" role="status" aria-live="polite"></p></div></div></section>';

    // 4. Reference library (English)
    h += '<section class="tool" id="tk-ref" aria-labelledby="tk-ref-h"><h2 id="tk-ref-h">' + esc(t("refHeading")) + "</h2>";
    h += "<p>" + esc(t("refNote")) + "</p>";
    h += "<h3>" + esc(t("refPitfalls")) + "</h3><p>" + codeText(tk.pitfallsNote || "") + "</p>";
    h += fieldHTML("tk-pit-sel", t("refPickLanguage"), '<select id="tk-pit-sel">' + listOptions(tk.pitfalls.map(function(p){ return [p.id, p.name]; }), "all") + "</select>");
    h += '<div id="tk-pit-out" class="ref-out"></div>';
    h += "<h3>" + esc(t("refCommands")) + "</h3><ul>" + (tk.commandsBefore || []).map(function(s){ return "<li>" + codeText(s) + "</li>"; }).join("") + "</ul>";
    h += fieldHTML("tk-cmd-sel", t("refPickOs"), '<select id="tk-cmd-sel">' + listOptions(tk.commands.map(function(c){ return [c.id, c.name]; }), "linux") + "</select>");
    h += '<div id="tk-cmd-out" class="ref-out"></div>';
    h += '<ul>' + (tk.commandsAfter || []).map(function(s){ return "<li>" + codeText(s) + "</li>"; }).join("") + "</ul>";
    h += "<h3>" + esc(t("refChecklist")) + "</h3><ul>" + (tk.checklistReporting || []).map(function(s){ return "<li>" + codeText(s) + "</li>"; }).join("") + "</ul>";
    tk.checklist.forEach(function(c){
      h += '<details class="check-item"><summary><span class="num">' + esc(c.n) + "</span> " + esc(c.title) + '</summary><div class="check-body">';
      h += "<p><strong>" + esc(t("refLookFor")) + "</strong> " + codeText(c.look) + "</p>";
      if(c.cmds && c.cmds.length) h += "<ul>" + c.cmds.map(function(s){ return "<li>" + codeText(s) + "</li>"; }).join("") + "</ul>";
      h += "</div></details>";
    });
    h += "</section>";
    root.innerHTML = h;
    bindAnchorScroll(".lesson-pill");

    function $(id){ return document.getElementById(id); }

    // Severity calculator
    function updateSeverity(){
      var i = parseInt($("tk-impact").value, 10), l = parseInt($("tk-like").value, 10), score = i * l, band = severityBand(score);
      var confKey = $("tk-conf").value;
      $("tk-sev-out").innerHTML = '<p class="result-main"><span class="result-label">' + esc(t("recSeverity")) + '</span> <span class="pill pill-' + band.toLowerCase() + '">' + esc(band) +
        '</span> <span class="result-math">' + i + " × " + l + " = " + score + "</span></p><p class=\"result-note\">" +
        esc(tf("sevConfLine", { conf: t(confKey === "confMedium" ? "confMediumFull" : confKey) })) + "</p>";
    }
    ["tk-impact", "tk-like", "tk-conf"].forEach(function(id){ $(id).addEventListener("change", updateSeverity); });
    updateSeverity();

    // Final status helper
    function updateStatus(){
      var flags = [1, 2, 3, 4].map(function(n){ return $("tk-q" + n).checked; });
      var idx = finalStatusIndex(flags);
      $("tk-stat-out").innerHTML = '<p class="result-main"><span class="result-label">' + esc(t("statResult")) + '</span> <span class="pill pill-' + STATUS_PILL[idx] + '">' + esc(FINAL_STATUSES[idx]) +
        '</span> <span class="result-math">' + esc(tf("statRule", { n: idx + 1 })) + '</span></p><p class="result-note">' + esc(t("statNote" + (idx + 1))) + "</p>";
    }
    [1, 2, 3, 4].forEach(function(n){ $("tk-q" + n).addEventListener("change", updateStatus); });
    updateStatus();

    // Defect record builder
    var RECORD_KEYS = { id: "tk-rec-id", title: "tk-rec-title", status: "tk-rec-status", severity: "tk-rec-severity", impact: "tk-rec-impact", priority: "tk-rec-priority",
      env: "tk-rec-env", pre: "tk-rec-pre", steps: "tk-rec-steps", expected: "tk-rec-expected", actual: "tk-rec-actual", evidence: "tk-rec-evidence",
      root: "tk-rec-root", regression: "tk-rec-regression", repro: "tk-rec-repro" };
    function recordValues(){
      var v = {};
      Object.keys(RECORD_KEYS).forEach(function(k){ v[k] = $(RECORD_KEYS[k]).value; });
      return v;
    }
    function updateRecord(){ $("tk-rec-md").textContent = recordMarkdown(recordValues()); }
    Object.keys(RECORD_KEYS).forEach(function(k){
      var el = $(RECORD_KEYS[k]);
      el.addEventListener(el.tagName === "SELECT" ? "change" : "input", updateRecord);
    });
    updateRecord();
    $("tk-rec-copy").addEventListener("click", function(){
      copyText($("tk-rec-md").textContent, $("tk-rec-md"), function(ok){ $("tk-rec-status-msg").textContent = ok ? t("recCopied") : t("recCopyFail"); });
    });
    $("tk-rec-download").addEventListener("click", function(){
      var v = recordValues();
      var name = (String(v.id).trim().replace(/[^\w.-]+/g, "-").replace(/^-+|-+$/g, "") || "defect-record") + ".md";
      downloadText(name, recordMarkdown(v));
    });

    // Reference library
    function updatePitfalls(){
      var entry = tk.pitfalls.filter(function(p){ return p.id === $("tk-pit-sel").value; })[0];
      $("tk-pit-out").innerHTML = entry ? pitfallHTML(entry) : "";
    }
    $("tk-pit-sel").addEventListener("change", updatePitfalls);
    updatePitfalls();
    function updateCommands(){
      var entry = tk.commands.filter(function(c){ return c.id === $("tk-cmd-sel").value; })[0];
      if(!entry){ $("tk-cmd-out").innerHTML = ""; return; }
      $("tk-cmd-out").innerHTML = '<pre tabindex="0" aria-label="' + esc(entry.name) + '"><code id="tk-cmd-code"></code></pre>' +
        (entry.footnote ? "<p>" + esc(entry.footnote) + "</p>" : "") +
        '<div class="cta-row tight left"><button class="btn secondary" id="tk-cmd-copy" type="button">' + esc(t("refCopyCommands")) + '</button></div>' +
        '<p class="tool-status" id="tk-cmd-msg" role="status" aria-live="polite"></p>';
      $("tk-cmd-code").textContent = commandsText(entry);
      $("tk-cmd-copy").addEventListener("click", function(){
        copyText($("tk-cmd-code").textContent, $("tk-cmd-code"), function(ok){ $("tk-cmd-msg").textContent = ok ? t("recCopied") : t("recCopyFail"); });
      });
    }
    $("tk-cmd-sel").addEventListener("change", updateCommands);
    updateCommands();
  }

  // ---------- Text fields that grow with their text, so nothing typed is hidden ----------
  function fitHeight(el){
    el.style.height = "auto";   // back to the rows attribute first, so the field can shrink too
    if(el.scrollHeight > el.clientHeight) el.style.height = (el.scrollHeight + el.offsetHeight - el.clientHeight) + "px";
  }
  document.addEventListener("input", function(e){ if(e.target.matches("textarea.grow")) fitHeight(e.target); });
  window.addEventListener("resize", function(){   // for example, turning the phone
    [].forEach.call(document.querySelectorAll("textarea.grow"), fitHeight);
    fitTables();
  });
  if(document.fonts) document.fonts.addEventListener("loadingdone", fitTables);   // text gets wider or narrower when its font arrives

  // ---------- Mobile menu ----------
  document.getElementById("qh-menu-btn").addEventListener("click", function(e){
    var open = document.getElementById("qh-sidebar").classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", open ? "true" : "false");
  });

  // "Skip to content" can't be a plain anchor: the router would read #qh-app as a route.
  document.getElementById("qh-skip").addEventListener("click", function(e){ e.preventDefault(); root.focus(); });
  // Ctrl+K / Cmd+K opens search. A modifier is required, so it never clashes with typing or screen-reader keys.
  document.addEventListener("keydown", function(e){
    if((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "k"){
      e.preventDefault();
      if(parseRoute().name === "search") document.getElementById("qh-course-search").focus();
      else location.hash = "#/search";
    }
  });

  applyStaticStrings();
  window.addEventListener("hashchange", render);
  render();
})();
