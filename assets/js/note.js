/* 學習筆記頁：下載連結和手機選單。 */
(function () {
  "use strict";
  var url = (window.GILI_CONFIG || {}).DOWNLOAD_URL;
  if (url) document.querySelectorAll("[data-download]").forEach(function (a) { a.href = url; });
  var toggle = document.querySelector(".nav-toggle"), links = document.getElementById("nav-links");
  toggle.addEventListener("click", function () {
    toggle.setAttribute("aria-expanded", String(links.classList.toggle("open")));
  });
})();
