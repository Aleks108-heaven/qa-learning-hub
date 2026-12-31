// Colour theme: "system" (default), "light" or "dark". Loaded in <head> so the stored choice applies before first paint.
// styles.css picks each colour with light-dark(), so switching themes only has to change color-scheme (via data-theme).
(function(){
  "use strict";
  var KEY = "qahub_theme_v1", MODES = ["system", "light", "dark"];
  var rootEl = document.documentElement;
  var hostTheme = rootEl.getAttribute("data-theme");   // a host page (the artifact viewer) may already have set one
  function get(){
    try{ var v = localStorage.getItem(KEY); return MODES.indexOf(v) !== -1 ? v : "system"; }catch(e){ return "system"; }
  }
  function apply(mode){
    if(mode !== "system") rootEl.setAttribute("data-theme", mode);
    else if(hostTheme) rootEl.setAttribute("data-theme", hostTheme);
    else rootEl.removeAttribute("data-theme");
  }
  function set(mode){
    if(MODES.indexOf(mode) === -1) return;
    try{ localStorage.setItem(KEY, mode); }catch(e){}
    apply(mode);
  }
  window.QAHUB_THEME = { modes: MODES, get: get, set: set };
  if(get() !== "system") apply(get());
})();
