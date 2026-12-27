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
  var book = document.querySelector(".fbook");
  if (tabs.length && panels.length) {
    var hasTab = function (key) {
      return tabs.some(function (t) { return t.getAttribute("data-tab") === key; });
    };
    var activate = function (key, updateHash) {
      if (!hasTab(key)) key = tabs[0].getAttribute("data-tab");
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
    var scrollToBook = function () {
      if (!book) return;
      var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      requestAnimationFrame(function () {
        book.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      });
    };
    var openFromHash = function () {
      var key = location.hash ? location.hash.slice(1) : "";
      if (key && hasTab(key)) {
        activate(key, false);
        scrollToBook();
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
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
  }
})();
