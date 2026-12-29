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

    var startList = document.querySelector(".nstart .nlist");
    if (startList) {
      var colorMap = { "f-pink": "r-pink", "f-sun": "r-sun", "f-mint": "r-mint", "f-violet": "r-violet", "f-lime": "r-lime" };
      var pool = [];
      panels.forEach(function (panel) {
        var catTitle = panel.querySelector(".fpanel-h h2");
        var catName = catTitle ? catTitle.textContent.trim() : "";
        var colorClass = "r-pink";
        Object.keys(colorMap).forEach(function (fk) {
          if (panel.classList.contains(fk)) colorClass = colorMap[fk];
        });
        Array.prototype.slice.call(panel.querySelectorAll("ol.nlist li a")).forEach(function (a) {
          var numEl = a.querySelector(".fnum");
          var h2El = a.querySelector("h2");
          var pEl = a.querySelector("p");
          if (!h2El || !pEl) return;
          pool.push({
            color: colorClass,
            href: a.getAttribute("href"),
            tag: catName + (numEl ? " · " + numEl.textContent.trim() : ""),
            titleHTML: h2El.innerHTML,
            desc: pEl.textContent
          });
        });
      });
      if (pool.length >= 3) {
        var shuffleBtn = document.querySelector(".nshuffle");
        var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        var shuffle = function (arr) {
          var copy = arr.slice();
          for (var j = copy.length - 1; j > 0; j--) {
            var k = Math.floor(Math.random() * (j + 1));
            var tmp = copy[j]; copy[j] = copy[k]; copy[k] = tmp;
          }
          return copy;
        };
        var pickThree = function () {
          var prevKey = "";
          try { prevKey = sessionStorage.getItem("giligowla_start_picks") || ""; } catch (e) {}
          var picked = null, pickedKey = "";
          for (var attempt = 0; attempt < 6; attempt++) {
            var candidate = shuffle(pool).slice(0, 3);
            var key = candidate.map(function (c) { return c.href; }).sort().join("|");
            if (key !== prevKey || attempt === 5) {
              picked = candidate;
              pickedKey = key;
              break;
            }
          }
          try { sessionStorage.setItem("giligowla_start_picks", pickedKey); } catch (e) {}
          return picked;
        };
        var renderCards = function (items) {
          startList.textContent = "";
          items.forEach(function (item) {
            var li = document.createElement("li");
            li.className = item.color;
            var a = document.createElement("a");
            a.href = item.href;
            var tag = document.createElement("span");
            tag.className = "ntag";
            tag.textContent = item.tag;
            var h2 = document.createElement("h2");
            h2.className = "hand";
            h2.innerHTML = item.titleHTML;
            var p = document.createElement("p");
            p.textContent = item.desc;
            a.appendChild(tag);
            a.appendChild(h2);
            a.appendChild(p);
            li.appendChild(a);
            startList.appendChild(li);
          });
        };
        var shuffling = false;
        var runShuffle = function () {
          if (shuffling) return;
          var finalPick = pickThree();
          if (reduceMotion) {
            renderCards(finalPick);
            return;
          }
          shuffling = true;
          if (shuffleBtn) shuffleBtn.disabled = true;
          startList.classList.remove("is-dealing", "is-shuffling");
          void startList.offsetWidth;
          startList.classList.add("is-shuffling");
          setTimeout(function () {
            renderCards(shuffle(pool).slice(0, 3));
            startList.classList.remove("is-shuffling");
            void startList.offsetWidth;
            startList.classList.add("is-shuffling");
          }, 150);
          setTimeout(function () {
            renderCards(finalPick);
            startList.classList.remove("is-shuffling");
            void startList.offsetWidth;
            startList.classList.add("is-dealing");
          }, 320);
          setTimeout(function () {
            startList.classList.remove("is-dealing");
            shuffling = false;
            if (shuffleBtn) shuffleBtn.disabled = false;
          }, 680);
        };
        runShuffle();
        if (shuffleBtn) {
          shuffleBtn.addEventListener("click", runShuffle);
        }
      }
    }
  }
})();
