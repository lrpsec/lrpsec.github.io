/* Theme toggle + single-line bio fitting. Theme storage matches lrpsec.com (lrpsec-theme: WHITE/BLACK). */
(function () {
  var KEY = "lrpsec-theme";
  var root = document.documentElement;
  var colorMeta = document.getElementById("theme-color");
  var btn = document.getElementById("theme-toggle");

  function current() { return root.getAttribute("data-theme") === "BLACK" ? "BLACK" : "WHITE"; }
  function apply(theme, persist) {
    root.setAttribute("data-theme", theme);
    if (colorMeta) colorMeta.setAttribute("content", theme === "BLACK" ? "#000000" : "#FFFFFF");
    if (btn) {
      btn.setAttribute("aria-pressed", theme === "BLACK" ? "true" : "false");
      btn.setAttribute("aria-label", window.lrpsecT ? window.lrpsecT("theme") : "Theme");
    }
    if (persist) { try { localStorage.setItem(KEY, theme); } catch (e) {} }
  }
  apply(current(), false);
  if (btn) btn.addEventListener("click", function () { apply(current() === "BLACK" ? "WHITE" : "BLACK", true); });
  if (window.matchMedia) {
    var media = window.matchMedia("(prefers-color-scheme: dark)");
    var onChange = function (e) {
      var saved = null;
      try { saved = localStorage.getItem(KEY); } catch (err) {}
      if (saved !== "WHITE" && saved !== "BLACK") apply(e.matches ? "BLACK" : "WHITE", false);
    };
    if (media.addEventListener) media.addEventListener("change", onChange);
  }

  /* Keep "Cybersecurity Professional | Founder of BRUTALIST SUITE" on one line in every language and width. */
  function fitRole() {
    document.querySelectorAll("[data-role]").forEach(function (el) {
      el.style.fontSize = "";
      var base = parseFloat(getComputedStyle(el).fontSize);
      var avail = el.clientWidth;
      var need = el.scrollWidth;
      if (need > avail && avail > 0) {
        el.style.fontSize = Math.floor(base * (avail / need) * 100) / 100 * 0.995 + "px";
      }
    });
  }
  window.addEventListener("resize", fitRole);
  document.documentElement.addEventListener("lrpsec-lang", fitRole);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitRole);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fitRole); else fitRole();
  window.lrpsecFitRole = fitRole;
})();
