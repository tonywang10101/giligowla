/* 學習筆記頁：手機選單與資料夾篩選。 */
(function () {
  "use strict";
  var toggle = document.querySelector(".nav-toggle"), links = document.getElementById("nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      toggle.setAttribute("aria-expanded", String(links.classList.toggle("open")));
    });
  }
  var btns = document.querySelectorAll("[data-folder-btn]");
  var folders = document.querySelectorAll("[data-folder]");
  if (btns.length && folders.length) {
    var apply = function (key) {
      btns.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-folder-btn") === key));
      });
      folders.forEach(function (f) {
        f.hidden = key !== "all" && f.getAttribute("data-folder") !== key;
      });
    };
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        apply(b.getAttribute("data-folder-btn"));
      });
    });
  }
})();
