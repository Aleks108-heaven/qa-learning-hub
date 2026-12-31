// Practice Lab logic, kept free of DOM code so tests/content.js can check it without a browser.
// The bug hunt runs every input through two functions: what the specification says, and what the "shipped" form does.
// Wherever they differ, the form has one of the eight seeded defects below.
(function(){
  "use strict";
  var BUG_IDS = ["B1", "B2", "B3", "B4", "B5", "B6", "B7", "B8"];
  var BUG_RULE = { B1: 1, B2: 1, B3: 2, B4: 2, B5: 3, B6: 4, B7: 5, B8: 6 };   // the rule each defect breaks, used for hints
  var UNIT_PRICE = 20;

  // "18", "18.5" and "18,5" are numbers; anything else (empty, text, signs, exponents) is NaN.
  function num(s){
    s = String(s == null ? "" : s).trim();
    return /^\d+([.,]\d+)?$/.test(s) ? Number(s.replace(",", ".")) : NaN;
  }
  function total(qty, discount, promo){
    var sum = qty * UNIT_PRICE;
    if(discount) sum = sum * 0.9;
    return Math.round((promo ? sum - 5 : sum) * 100) / 100;
  }
  function judge(input){
    var bugs = [], fields = [];
    // Compares one field's verdicts; a wrong acceptance and a wrong rejection are different defects.
    function field(name, specOk, formOk, wrongAccept, wrongReject){
      if(!formOk) fields.push(name);
      if(formOk && !specOk) bugs.push(wrongAccept);
      if(!formOk && specOk) bugs.push(wrongReject);
      return specOk && formOk;
    }
    var rawName = String(input.name || ""), len = Array.from(rawName.trim()).length;
    var nameOk = field("name", len >= 2 && len <= 30, (len >= 2 && len < 30) || (len === 0 && rawName.length >= 2), "B1", "B2");

    var age = num(input.age);
    var ageOk = field("age", Number.isInteger(age) && age >= 18 && age <= 99, age > 18 && age <= 99, "B4", "B3");

    var email = String(input.email || "").trim();
    var emailSpec = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(email);
    var emailOk = field("email", emailSpec, emailSpec || /^[^\s@]+@[^\s@.]+$/.test(email), "B5", null);

    var qty = num(input.qty);
    var qtyOk = field("qty", Number.isInteger(qty) && qty >= 1 && qty <= 10, Number.isInteger(qty) && qty >= 0 && qty <= 10, "B6", null);

    var accepted = fields.length === 0, promo = String(input.promo || "").trim(), shown = null;
    if(accepted){
      var specPromo = promo.toUpperCase() === "SAVE5", formPromo = promo === "SAVE5";
      shown = total(qty, qty > 5, formPromo);
      if(nameOk && ageOk && emailOk && qtyOk){
        if(qty === 5) bugs.push("B7");
        if(specPromo !== formPromo) bugs.push("B8");
      }
    }
    return { accepted: accepted, fields: fields, total: shown, bugs: bugs };
  }

  // Two-value BVA: each boundary and its neighbour outside the range. Three-value: each boundary and both neighbours.
  function boundaryValues(lo, hi, method){
    var v = method === "three" ? [lo - 1, lo, lo + 1, hi - 1, hi, hi + 1] : [lo - 1, lo, hi, hi + 1];
    return v.filter(function(x, i){ return v.indexOf(x) === i; }).sort(function(a, b){ return a - b; });
  }
  function checkBoundary(text, lo, hi, method){
    var parts = String(text).split(/[\s,;]+/).filter(Boolean);
    if(!parts.length || parts.some(function(p){ return !/^-?\d{1,6}$/.test(p); })) return { valid: false };
    var given = parts.map(Number).filter(function(x, i, a){ return a.indexOf(x) === i; });
    var want = boundaryValues(lo, hi, method);
    var missing = want.filter(function(x){ return given.indexOf(x) === -1; });
    var extra = given.filter(function(x){ return want.indexOf(x) === -1; });
    return { valid: true, ok: !missing.length && !extra.length, missing: missing, extra: extra, want: want };
  }

  var STATUS_TEXT = { 200: "OK", 201: "Created", 204: "No Content", 301: "Moved Permanently", 304: "Not Modified", 400: "Bad Request", 401: "Unauthorized",
    403: "Forbidden", 404: "Not Found", 405: "Method Not Allowed", 409: "Conflict", 429: "Too Many Requests", 500: "Internal Server Error", 503: "Service Unavailable" };
  // Item n uses the UI string "sc" + n. Options leave out codes that a reasonable API could also return in that situation.
  var STATUS_ITEMS = [
    { n: 1, code: 201, options: [201, 204, 301, 409] }, { n: 2, code: 204, options: [201, 204, 304, 404] },
    { n: 3, code: 401, options: [400, 401, 404, 409] }, { n: 4, code: 403, options: [400, 403, 409, 500] },
    { n: 5, code: 404, options: [204, 401, 404, 500] }, { n: 6, code: 400, options: [400, 404, 409, 500] },
    { n: 7, code: 409, options: [201, 401, 404, 409] }, { n: 8, code: 429, options: [400, 401, 429, 500] },
    { n: 9, code: 500, options: [400, 404, 409, 500] }, { n: 10, code: 503, options: [404, 409, 429, 503] },
    { n: 11, code: 304, options: [201, 301, 304, 404] }, { n: 12, code: 405, options: [401, 405, 409, 500] }
  ];

  window.QAHUB_PRACTICE = { BUG_IDS: BUG_IDS, BUG_RULE: BUG_RULE, judge: judge, boundaryValues: boundaryValues, checkBoundary: checkBoundary, STATUS_TEXT: STATUS_TEXT, STATUS_ITEMS: STATUS_ITEMS };
})();
