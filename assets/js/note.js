/* 學習筆記頁：手機選單。 */
(function () {
  "use strict";
  var toggle = document.querySelector(".nav-toggle"), links = document.getElementById("nav-links");
  toggle.addEventListener("click", function () {
    toggle.setAttribute("aria-expanded", String(links.classList.toggle("open")));
  });
})();
