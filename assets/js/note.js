/* 學習筆記頁：手機選單與資料夾分頁切換。 */
(function () {
  "use strict";
  var toggle = document.querySelector(".nav-toggle"), links = document.getElementById("nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      toggle.setAttribute("aria-expanded", String(links.classList.toggle("open")));
    });
  }
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"][data-tab]'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('[role="tabpanel"][data-panel]'));
  if (tabs.length && panels.length) {
    var activate = function (key, updateHash) {
      var found = tabs.some(function (t) { return t.getAttribute("data-tab") === key; });
      if (!found) key = tabs[0].getAttribute("data-tab");
      tabs.forEach(function (t) {
        var on = t.getAttribute("data-tab") === key;
        t.setAttribute("aria-selected", String(on));
        t.setAttribute("tabindex", on ? "0" : "-1");
      });
      panels.forEach(function (p) {
        p.hidden = p.getAttribute("data-panel") !== key;
      });
      if (updateHash && history.replaceState) {
        history.replaceState(null, "", "#" + key);
      }
    };
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () {
        activate(t.getAttribute("data-tab"), true);
      });
      t.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") next = tabs[(i + 1) % tabs.length];
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (next) {
          e.preventDefault();
          activate(next.getAttribute("data-tab"), true);
          next.focus();
        }
      });
    });
    if (location.hash) {
      activate(location.hash.slice(1), false);
    }
    window.addEventListener("hashchange", function () {
      if (location.hash) activate(location.hash.slice(1), false);
    });
  }
})();
