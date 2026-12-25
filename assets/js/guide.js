/* 說明書：流程圖切換、功能搜尋、放大截圖。沒有 JavaScript 時，全部內容照樣看得到。 */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // 下載連結和手機選單
  var url = (window.GILI_CONFIG || {}).DOWNLOAD_URL;
  if (url) $$("[data-download]").forEach(function (a) { a.href = url; });
  var toggle = $(".nav-toggle"), links = $("#nav-links");
  function menu(open) { links.classList.toggle("open", open); toggle.setAttribute("aria-expanded", String(open)); }
  toggle.addEventListener("click", function () { menu(!links.classList.contains("open")); });
  links.addEventListener("click", function (e) { if (e.target.closest("a")) menu(false); });

  // 四條流程一次只看一條
  var routes = $$(".route"), tabs = $$(".rtab");
  function show(id) {
    routes.forEach(function (r) { r.hidden = r.id !== id; });
    tabs.forEach(function (t) {
      if (t.dataset.tab === id) t.setAttribute("aria-current", "true"); else t.removeAttribute("aria-current");
    });
  }
  show(routes[0].id);
  tabs.forEach(function (t) {
    t.addEventListener("click", function (e) {
      e.preventDefault(); // 停在原地切換，不往下捲
      show(t.dataset.tab);
      history.replaceState(null, "", "#" + t.dataset.tab);
    });
  });

  // 網址的 # 指到哪裡，就先把那一段打開再捲過去
  function go() {
    var el = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!el) return;
    var route = el.closest(".route");
    if (route) show(route.id);
    if (el.closest("#wiki")) { q.value = ""; filter(); }
    if (el.matches("details")) el.open = true;
    // 選流程時把分頁按鈕一起留在畫面上
    (route === el ? $(".rtabs") : el).scrollIntoView();
  }
  window.addEventListener("hashchange", go);
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (a && !a.dataset.tab && a.getAttribute("href") === location.hash) go(); // 重複點同一個連結
  });

  // 找功能
  var q = $("#q"), qn = $("#qn"), entries = $$(".entry");
  $("#finder").hidden = false;
  function filter() {
    var words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean), n = 0;
    entries.forEach(function (d) {
      var text = d.textContent.toLowerCase();
      var hit = words.every(function (w) { return text.indexOf(w) >= 0; });
      d.hidden = !hit;
      if (hit) n++;
    });
    $$(".wgroup").forEach(function (g) { g.hidden = !$(".entry:not([hidden])", g); });
    qn.textContent = !words.length ? "" : n ? "找到 " + n + " 個" : "找不到，換個說法試試看";
  }
  q.addEventListener("input", filter);

  // 捲到哪一步，流程圖和分類就標到哪裡
  if ("IntersectionObserver" in window) {
    var spy = function (items, find, mark) {
      var io = new IntersectionObserver(function (list) {
        list.forEach(function (i) { if (i.isIntersecting) mark(find(i.target.id)); });
      }, { rootMargin: "-25% 0px -65% 0px" });
      items.forEach(function (el) { io.observe(el); });
    };
    spy($$(".gstep"), function (id) { return $('.chart a[href="#' + id + '"]'); }, function (a) {
      $$(".chart .now").forEach(function (b) { b.classList.remove("now"); });
      if (a) a.classList.add("now");
    });
    spy($$(".wgroup"), function (id) { return $('.toc a[href="#' + id + '"]'); }, function (a) {
      $$(".toc a").forEach(function (b) { b.removeAttribute("aria-current"); });
      a.setAttribute("aria-current", "true");
    });
  }

  // 點截圖放大
  var zoom = $("#zoom"), big = $("img", zoom);
  if (zoom.showModal) {
    $$("[data-zoom]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        big.src = a.getAttribute("href");
        big.alt = $("img", a).alt;
        zoom.showModal();
      });
    });
    zoom.addEventListener("click", function (e) { if (e.target === zoom || e.target.id === "zoomX") zoom.close(); });
  }

  // 複製終端機指令
  var copy = $("#copy");
  if (navigator.clipboard) {
    copy.hidden = false;
    copy.addEventListener("click", function () {
      navigator.clipboard.writeText($("#cmd").textContent).then(function () { copy.textContent = "已複製"; }, function () { copy.textContent = "請手動選取"; });
    });
  }

  go();
})();
