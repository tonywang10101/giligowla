(function () {
  "use strict";
  var CFG = window.GILI_CONFIG || {};
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var INK = "#143A43";
  var hasRough = typeof window.rough !== "undefined";
  var SVGNS = "http://www.w3.org/2000/svg";

  /* ---------- config wiring ---------- */
  document.querySelectorAll('[data-download="mac"]').forEach(function (a) {
    if (CFG.MAC_DOWNLOAD_URL) a.setAttribute("href", CFG.MAC_DOWNLOAD_URL);
  });
  document.querySelectorAll('[data-win-download="store"]').forEach(function (a) {
    if (CFG.WINDOWS_STORE_URL) a.setAttribute("href", CFG.WINDOWS_STORE_URL);
  });
  document.querySelectorAll('[data-win-download="file"]').forEach(function (a) {
    if (CFG.WINDOWS_DOWNLOAD_URL) a.setAttribute("href", CFG.WINDOWS_DOWNLOAD_URL);
  });
  document.querySelectorAll("[data-contact]").forEach(function (a) {
    if (CFG.CONTACT_EMAIL) { a.href = "mailto:" + CFG.CONTACT_EMAIL; a.textContent = CFG.CONTACT_EMAIL; }
  });

  /* ---------- nav ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  links.addEventListener("click", function (e) {
    if (e.target.closest("a")) { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
  });

  /* ---------- svg helpers ---------- */
  function clear(svg) { while (svg.firstChild) svg.removeChild(svg.firstChild); }
  function el(name, attrs, text) {
    var n = document.createElementNS(SVGNS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    return n;
  }
  function txt(svg, x, y, s, opts) {
    opts = opts || {};
    var t = el("text", { x: x, y: y, "font-size": opts.size || 12, fill: opts.fill || INK, "text-anchor": opts.anchor || "start",
      "font-family": opts.hand ? "Huninn, PingFang TC, sans-serif" : "-apple-system, PingFang TC, Noto Sans TC, sans-serif",
      "font-weight": opts.bold ? 700 : 400 }, s);
    svg.appendChild(t); return t;
  }
  function R(svg) {
    // rough.js wrapper with fallback to plain svg shapes
    if (hasRough) {
      var rc = window.rough.svg(svg);
      return {
        rect: function (x, y, w, h, o) { var n = rc.rectangle(x, y, w, h, base(o)); svg.appendChild(n); return n; },
        circle: function (x, y, d, o) { var n = rc.circle(x, y, d, base(o)); svg.appendChild(n); return n; },
        line: function (x1, y1, x2, y2, o) { var n = rc.line(x1, y1, x2, y2, base(o)); svg.appendChild(n); return n; },
        arc: function (x, y, w, h, a, b, o) { var n = rc.arc(x, y, w, h, a, b, true, base(o)); svg.appendChild(n); return n; },
        path: function (d, o) { var n = rc.path(d, base(o)); svg.appendChild(n); return n; }
      };
    }
    return {
      rect: function (x, y, w, h, o) { o = o || {}; var n = el("rect", { x: x, y: y, width: w, height: h, rx: 6, fill: o.fill || "none", stroke: o.stroke || INK, "stroke-width": 2 }); svg.appendChild(n); return n; },
      circle: function (x, y, d, o) { o = o || {}; var n = el("circle", { cx: x, cy: y, r: d / 2, fill: o.fill || "none", stroke: o.stroke || INK, "stroke-width": 2 }); svg.appendChild(n); return n; },
      line: function (x1, y1, x2, y2, o) { o = o || {}; var n = el("line", { x1: x1, y1: y1, x2: x2, y2: y2, stroke: o.stroke || INK, "stroke-width": o.strokeWidth || 2 }); svg.appendChild(n); return n; },
      arc: function (x, y, w, h, a, b, o) { o = o || {}; var r = w / 2, x1 = x + r * Math.cos(a), y1 = y + r * Math.sin(a), x2 = x + r * Math.cos(b), y2 = y + r * Math.sin(b);
        var n = el("path", { d: "M" + x + " " + y + " L" + x1 + " " + y1 + " A" + r + " " + r + " 0 " + (b - a > Math.PI ? 1 : 0) + " 1 " + x2 + " " + y2 + " Z", fill: o.fill || "none", stroke: INK, "stroke-width": 2 }); svg.appendChild(n); return n; },
      path: function (d, o) { o = o || {}; var n = el("path", { d: d, fill: o.fill || "none", stroke: o.stroke || INK, "stroke-width": o.strokeWidth || 2 }); svg.appendChild(n); return n; }
    };
  }
  function base(o) {
    o = o || {};
    var b = { stroke: INK, strokeWidth: 2, roughness: 1.3, bowing: 1.2, seed: 7, fillWeight: 1.6, hachureGap: 5 };
    for (var k in o) b[k] = o[k];
    return b;
  }

  /* ---------- DEMO DATA (fictional) ---------- */
  var SKILLS = [
    { id: "open", name: "開放式問句", color: "#8FD3E3" },
    { id: "feel", name: "情感反映", color: "#F58AB8" },
    { id: "restate", name: "重述", color: "#43B5CF" },
    { id: "summary", name: "摘要", color: "#BFE7EF" },
    { id: "here", name: "立即性", color: "#FFD84D" }
  ];
  var SPK = { "心理師": "#8FD3E3", "個案": "#F9C3DC" };
  var LINES = [
    { t: 8, who: "心理師", text: "今天想從哪裡開始聊呢？", tag: "open" },
    { t: 20, who: "個案", text: "最近報告一直趕不完，晚上都睡不好，很擔心會被當掉。" },
    { t: 78, who: "心理師", text: "聽起來你很焦慮，也真的有點累了。", tag: "feel" },
    { t: 104, who: "個案", text: "對，而且我覺得很孤單，室友都不太講話。" },
    { t: 150, who: "心理師", text: "你說室友都不太講話，讓你覺得好像只剩自己一個人。", tag: "restate" },
    { t: 178, who: "個案", text: "嗯⋯⋯不過上週跟學姊吃飯，那天其實滿開心的。" },
    { t: 236, who: "心理師", text: "那頓飯和平常有什麼不一樣？", tag: "open" },
    { t: 252, who: "個案", text: "她會聽我說完，不會急著給建議，我覺得很安心。" },
    { t: 318, who: "心理師", text: "所以，被好好聽完，對你來說很重要；可是一回到報告，擔心又回來了。", tag: "summary" },
    { t: 352, who: "個案", text: "對，想到下週要上台還是好煩，也有點生氣自己一直拖。" },
    { t: 418, who: "心理師", text: "我注意到你說到上台時，聲音變小了，現在感覺怎麼樣？", tag: "here" },
    { t: 446, who: "個案", text: "⋯⋯有點緊張吧，但說出來好像好一點。" }
  ];
  var END = 480;
  LINES.forEach(function (l, i) { l.end = i < LINES.length - 1 ? LINES[i + 1].t : END; });
  var EMO = [
    { cat: "擔心類", words: ["擔心", "焦慮", "緊張", "煩"], color: "#BFE7EF" },
    { cat: "難過類", words: ["孤單", "累"], color: "#8FD3E3" },
    { cat: "開心類", words: ["開心", "安心"], color: "#FFE98A" },
    { cat: "生氣類", words: ["生氣"], color: "#F58AB8" }
  ];
  var ALL_EMO_WORDS = [];
  EMO.forEach(function (c) { c.words.forEach(function (w) { ALL_EMO_WORDS.push(w); }); });

  var state = { filter: null, sel: null, who: "all" };
  function skill(id) { for (var i = 0; i < SKILLS.length; i++) if (SKILLS[i].id === id) return SKILLS[i]; return null; }
  function fmt(s) { var m = Math.floor(s / 60), x = Math.round(s % 60); return "0" + m + ":" + (x < 10 ? "0" : "") + x; }
  function escapeHtml(s) { return s.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ratio */
  function drawRatio() {
    var svg = document.getElementById("ratioChart"); if (!svg) return;
    var title = svg.querySelector("title"); clear(svg); if (title) svg.appendChild(title);
    var tot = { "心理師": 0, "個案": 0 };
    LINES.forEach(function (l) { tot[l.who] += l.end - l.t; });
    var sum = tot["心理師"] + tot["個案"];
    var pc = Math.round(tot["心理師"] / sum * 100), pk = 100 - pc;
    var r = R(svg), a0 = -Math.PI / 2, a1 = a0 + 2 * Math.PI * tot["心理師"] / sum;
    r.arc(100, 100, 168, 168, a0, a1, { fill: SPK["心理師"], fillStyle: "hachure", hachureAngle: 60 });
    r.arc(100, 100, 168, 168, a1, a0 + 2 * Math.PI, { fill: SPK["個案"], fillStyle: "zigzag", hachureGap: 6 });
    r.circle(100, 100, 82, { fill: "#FFFFFF", fillStyle: "solid" });
    txt(svg, 100, 98, "8 分鐘", { size: 16, anchor: "middle", hand: true });
    txt(svg, 100, 118, "示範片段", { size: 11, anchor: "middle", fill: "#4A6A72" });
    var lg = document.getElementById("ratioLegend");
    lg.innerHTML = '<li><span class="sw" style="background:' + SPK["心理師"] + '"></span>心理師 <b>' + pc + '%</b></li>' +
      '<li><span class="sw" style="background:' + SPK["個案"] + '"></span>個案 <b>' + pk + '%</b></li>';
    svg.setAttribute("aria-label", "說話比例：心理師 " + pc + "%，個案 " + pk + "%");
  }

  /* chips */
  function drawChips() {
    var box = document.getElementById("skillChips"); if (!box) return;
    box.innerHTML = "";
    var all = document.createElement("button");
    all.type = "button"; all.className = "chip"; all.textContent = "全部";
    all.setAttribute("aria-pressed", state.filter ? "false" : "true");
    if (!state.filter) all.style.background = "#FFF3B8";
    all.addEventListener("click", function () { state.filter = null; render(); });
    box.appendChild(all);
    SKILLS.forEach(function (s) {
      var n = LINES.filter(function (l) { return l.tag === s.id; }).length;
      var b = document.createElement("button");
      b.type = "button"; b.className = "chip"; b.dataset.skill = s.id;
      b.textContent = s.name + " " + n;
      var on = state.filter === s.id;
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.style.background = on ? s.color : "#fff";
      b.style.borderColor = INK;
      b.style.boxShadow = on ? "2px 2px 0 " + INK : "inset 0 -5px 0 " + s.color;
      b.addEventListener("click", function () { state.filter = state.filter === s.id ? null : s.id; render(); });
      box.appendChild(b);
    });
  }

  /* timeline */
  function drawTimeline() {
    var svg = document.getElementById("timeline"); if (!svg) return;
    clear(svg);
    var x0 = 64, x1 = 508, sx = function (s) { return x0 + (x1 - x0) * s / END; };
    var r = R(svg);
    txt(svg, 4, 26, "心理師", { size: 11 }); txt(svg, 4, 50, "個案", { size: 11 }); txt(svg, 4, 79, "技巧", { size: 11 });
    LINES.forEach(function (l, i) {
      var y = l.who === "心理師" ? 16 : 40;
      var dim = state.filter && l.tag !== state.filter;
      var g = r.rect(sx(l.t) + 1, y, Math.max(4, sx(l.end) - sx(l.t) - 2), 14, { fill: SPK[l.who], fillStyle: "solid", roughness: 0.8, strokeWidth: 1.4, seed: 3 + i });
      g.style.opacity = dim ? 0.3 : 1; g.style.cursor = "pointer";
      g.addEventListener("click", function () { select(i); });
    });
    r.line(x0, 92, x1, 92, { strokeWidth: 1.5, roughness: 0.8 });
    for (var m = 0; m <= 8; m += 2) { txt(svg, sx(m * 60), 106, "0" + m + ":00", { size: 10, anchor: "middle", fill: "#4A6A72" }); r.line(sx(m * 60), 89, sx(m * 60), 95, { strokeWidth: 1.2 }); }
    LINES.forEach(function (l, i) {
      if (!l.tag) return;
      var s = skill(l.tag), dim = state.filter && state.filter !== l.tag;
      var big = state.sel === i;
      var c = r.circle(sx(l.t), 74, big ? 22 : 15, { fill: s.color, fillStyle: "solid", strokeWidth: big ? 2.6 : 1.8, seed: 11 + i });
      c.style.opacity = dim ? 0.2 : 1; c.style.cursor = "pointer";
      var tt = el("title", {}, fmt(l.t) + " " + s.name); c.appendChild(tt);
      c.addEventListener("click", function () { select(i); });
    });
    if (state.sel != null) {
      var px = sx(LINES[state.sel].t);
      r.line(px, 8, px, 92, { stroke: "#F24690", strokeWidth: 2.4, roughness: 0.6 });
    }
  }

  /* transcript */
  function drawTranscript() {
    var ol = document.getElementById("transcript"); if (!ol) return;
    var re = new RegExp("(" + ALL_EMO_WORDS.join("|") + ")", "g");
    ol.innerHTML = "";
    LINES.forEach(function (l, i) {
      var li = document.createElement("li");
      li.tabIndex = 0; li.setAttribute("role", "button");
      var s = l.tag ? skill(l.tag) : null;
      li.setAttribute("aria-label", fmt(l.t) + " " + l.who + "：" + l.text + (s ? "（技巧：" + s.name + "）" : ""));
      if (state.sel === i) li.classList.add("on");
      if (state.filter && l.tag !== state.filter) li.classList.add("dim");
      var tag = s ? '<span class="tg" style="background:' + s.color + '">' + s.name + "</span>" : "";
      li.innerHTML = '<span class="meta"><span class="spk" style="background:' + SPK[l.who] + '">' + l.who + '</span><span class="t">' + fmt(l.t) + "</span></span>" +
        '<span class="line">' + escapeHtml(l.text).replace(re, "<mark>$1</mark>") + tag + "</span>";
      li.addEventListener("click", function () { select(i); });
      li.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(i); } });
      ol.appendChild(li);
    });
  }

  /* emotion */
  function drawEmotion() {
    var svg = document.getElementById("emotionChart"); if (!svg) return;
    clear(svg);
    var lines = LINES.filter(function (l) { return state.who === "all" || l.who === state.who; });
    var found = {};
    var data = EMO.map(function (c) {
      var n = 0;
      c.words.forEach(function (w) {
        lines.forEach(function (l) { var k = l.text.split(w).length - 1; if (k) { n += k; found[w] = (found[w] || 0) + k; } });
      });
      return { cat: c.cat, n: n, color: c.color };
    });
    var max = Math.max(4, Math.max.apply(null, data.map(function (d) { return d.n; })));
    var r = R(svg), x0 = 70, w = 220;
    data.forEach(function (d, i) {
      var y = 14 + i * 38;
      txt(svg, 4, y + 19, d.cat, { size: 14, hand: true });
      if (d.n > 0) r.rect(x0, y + 4, w * d.n / max, 22, { fill: d.color, fillStyle: "hachure", hachureGap: 4, seed: 21 + i });
      else r.line(x0, y + 15, x0 + 6, y + 15, { strokeWidth: 2 });
      txt(svg, x0 + w * d.n / max + 8, y + 20, d.n + " 次", { size: 13, bold: true });
    });
    var ws = Object.keys(found).map(function (k) { return "「" + k + "」" + found[k]; });
    var p = document.getElementById("emotionWords");
    p.textContent = ws.length ? "比對到的詞：" + ws.join("、") + "（詞彙表在 App 裡可以自己編輯）" : "這位說話者的片段裡沒有比對到詞彙表裡的詞。";
  }

  function select(i) {
    state.sel = state.sel === i ? null : i;
    render();
    var l = LINES[i];
    if (state.sel != null && l.tag) {
      var chip = document.querySelector('.chip[data-skill="' + l.tag + '"]');
      if (chip && !reduceMotion) { chip.classList.remove("flash"); void chip.offsetWidth; chip.classList.add("flash"); }
    }
    var li = document.querySelectorAll("#transcript li")[i];
    if (li && document.activeElement && document.activeElement.closest && document.activeElement.closest("#transcript")) li.focus();
  }
  function render() { drawChips(); drawTimeline(); drawTranscript(); drawEmotion(); }
  document.querySelectorAll(".seg-b").forEach(function (b) {
    b.addEventListener("click", function () {
      state.who = b.dataset.who;
      document.querySelectorAll(".seg-b").forEach(function (x) { var on = x === b; x.classList.toggle("is-on", on); x.setAttribute("aria-pressed", on ? "true" : "false"); });
      drawEmotion();
    });
  });
  drawRatio(); render();

  /* ---------- WORKFLOWS ---------- */
  var FLOWS = {
    transcript: {
      intro: "把錄音變成可以交出去的逐字稿。最花時間的打字，交給電腦；你專心聽、專心改。",
      extra: "",
      steps: [
        { s: "匯入或錄音", h: "匯入錄音，或直接在 App 裡錄", b: "支援 MP3、M4A、WAV、FLAC、AAC，還有含聲音的 MP4、MOV、WebM、AVI 影片。檔案多的話，可以一次排好，讓電腦依序轉換。", art: "import" },
        { s: "在你的電腦上轉逐字稿", h: "在你的電腦上轉成逐字稿", b: "辨識、標點和分辨說話者都在你的電腦上完成，錄音不會上傳。兩人會談、三人演練都能自動分出說話者，聽一句就能確認誰是誰。", art: "asr" },
        { s: "邊聽邊校對", h: "邊聽邊校對，改起來很順", b: "點一個字就從那裡播放，可以 0.5–2 倍速聽；比較沒把握的字會標「請檢查」。說錯人可以改說話者，常見專有名詞可以加進自己的字庫。", art: "proof" },
        { s: "檢查、匯出 Word", h: "檢查名字，匯出 Word", b: "匯出對話式 Word 逐字稿或三欄諮商分析表，每位說話者各自編號；匯出前會先做去識別檢查。有影片的話，也能做成字幕檔，或直接匯出有字幕的影片。", art: "export" }
      ]
    },
    practice: {
      intro: "演練錄音不只是存起來。標一標、看一看，下次督導就有具體的東西可以討論。",
      extra: "想把整場會談寫成一份完整的整理，可以接著看「歷程分析」。",
      steps: [
        { s: "標記技巧與關鍵時刻", h: "標記助人技巧和關鍵時刻", b: "在逐字稿上標記你用了哪些助人技巧（清單可以自己調整、改顏色），把重要片段打上星號，也能標出空椅、角色扮演這類活動時段。", art: "tag" },
        { s: "打開分析圖表", h: "用圖表看見自己的習慣", b: "誰說得比較多、每輪說多久、沉默在哪裡、技巧怎麼分布、常用哪些口頭語，一眼就看得到。圖表只描述，不打分數、不做診斷。", art: "chart" },
        { s: "寫下疑問", h: "把想問的寫在旁邊", b: "在段落旁寫筆記，標成「待釐清」或「已回應」，督導前整理一下就知道要問什麼。", art: "note" },
        { s: "和督導一起回顧", h: "帶著資料和督導回顧", b: "匯出去識別後的 Word 或分析表；也可以存成加密的 .gig 檔，督導用嘰哩呱啦打開就能邊聽邊看你的標記。", art: "share" }
      ]
    },
    process: {
      intro: "圖表告訴你發生了什麼，歷程分析讓你寫下「我怎麼理解它」。一場會談可以寫，同一位個案談了很多次，也能整理成一份個案報告。",
      extra: "內容都由你自己寫，App 不會替你判斷或補字。基本資料請用化名，匯出前一樣會先做去識別檢查。",
      steps: [
        { s: "寫下每次會談", h: "照著 SOAP 四段，寫下這次會談", b: "個案說了什麼、你觀察到什麼、你怎麼理解、接下來打算怎麼做，每一段都有提示。寫的時候，逐字稿就在下面，隨時可以回去聽。", art: "soap" },
        { s: "留一段給自己", h: "心理師自評，留給自己", b: "分成「做得好的地方」和「可以改進的地方」。這些通常比較私人，所以預設不會放進匯出檔，要自己勾選才會帶出去。", art: "selfeval" },
        { s: "把多次會談放一起", h: "把同一位個案的多次會談放在一起", b: "建立「歷程研究」，填上每份逐字稿是第幾次會談。會談時間軸會把每一次上下排開，看主題怎麼出現、怎麼變化。", art: "sessions" },
        { s: "寫成個案報告", h: "四步寫成一份個案報告", b: "基本資訊、每次會談、概念化與反思、產出報告。前面寫過的歷程分析和自評會自動帶進來；最後挑幾輪對話放附錄，匯出成 Word。", art: "casereport" }
      ]
    },
    research: {
      intro: "訪談研究也可以在同一個地方完成：從逐字稿一路到引文報告，每一句都找得回原本的錄音位置。",
      extra: "兩位編碼者可以各自編碼，再看兩人的一致程度。同一位個案的多次會談，請看「歷程分析」。",
      steps: [
        { s: "建立編碼簿", h: "建立你的編碼簿", b: "把編碼（code）整理成樹狀結構，也可以放入訪談大綱，之後在別的研究專案沿用。", art: "codebook" },
        { s: "替文字編碼", h: "選一段文字，加上編碼", b: "在逐字稿上選取文字，點一下就加上編碼；可以隨手寫備忘錄記下想法。", art: "code" },
        { s: "歸納成主題", h: "把編碼歸納成類別與主題", b: "把相近的編碼拖在一起，整理出類別和主題，慢慢長出你的研究架構。", art: "theme" },
        { s: "用圖表和摘要檢查", h: "用圖表和摘要表，回頭檢查", b: "熱點圖看編碼出現在哪些人身上，也能把每個人的引文並排讀；另外可以看哪些編碼常一起出現。摘要表讓你替每一格寫一小段，慢慢寫出結果。", art: "matrix" },
        { s: "引文附來源", h: "每則引文都附來源", b: "引文會帶著代號、時間碼和出處，點一下就能回去聽原本那一段。", art: "quote" },
        { s: "匯出成果", h: "匯出可以直接用的成果", b: "匯出引文報告（Word／Markdown）、編碼明細與次數表（CSV，Excel 可開），或打包成加密的 .gigp 交給共同研究者。習慣用 NVivo 的話，也能把整個研究專案帶過去（.qdpx）。", art: "rexport" }
      ]
    }
  };
  var flowKey = "transcript", flowIdx = 0;
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".tab"));
  function setFlow(k, focus) {
    flowKey = k; flowIdx = 0;
    tabs.forEach(function (t) { var on = t.dataset.flow === k; t.setAttribute("aria-selected", on ? "true" : "false"); t.tabIndex = on ? 0 : -1; if (on) { document.getElementById("panel-flow").setAttribute("aria-labelledby", t.id); if (focus) t.focus(); } });
    var panel = document.getElementById("panel-flow");
    panel.className = "flow f-" + k;
    document.getElementById("flowIntro").textContent = FLOWS[k].intro;
    document.getElementById("flowExtra").textContent = FLOWS[k].extra;
    var ol = document.getElementById("flowSteps"); ol.innerHTML = "";
    FLOWS[k].steps.forEach(function (st, i) {
      var li = document.createElement("li");
      var b = document.createElement("button"); b.type = "button"; b.className = "step-b";
      b.innerHTML = '<span class="n">' + (i + 1) + "</span><span>" + st.s + "</span>";
      b.addEventListener("click", function () { setStep(i); });
      li.appendChild(b); ol.appendChild(li);
    });
    setStep(0);
  }
  function setStep(i) {
    var steps = FLOWS[flowKey].steps;
    flowIdx = Math.max(0, Math.min(steps.length - 1, i));
    var st = steps[flowIdx];
    document.querySelectorAll("#flowSteps .step-b").forEach(function (b, j) { if (j === flowIdx) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
    document.getElementById("flowNum").textContent = "步驟 " + (flowIdx + 1) + " / " + steps.length;
    document.getElementById("flowTitle").textContent = st.h;
    document.getElementById("flowBody").textContent = st.b;
    document.getElementById("flowPrev").disabled = flowIdx === 0;
    document.getElementById("flowNext").textContent = flowIdx === steps.length - 1 ? "換下一種用法 →" : "下一步 →";
    drawArt(st.art);
    if (!reduceMotion) { var stage = document.querySelector(".flow-stage"); stage.classList.remove("fade-in"); void stage.offsetWidth; stage.classList.add("fade-in"); }
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { setFlow(t.dataset.flow); });
    t.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); var n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length]; setFlow(n.dataset.flow, true); }
    });
  });
  document.getElementById("flowPrev").addEventListener("click", function () { setStep(flowIdx - 1); });
  document.getElementById("flowNext").addEventListener("click", function () {
    var steps = FLOWS[flowKey].steps;
    if (flowIdx < steps.length - 1) setStep(flowIdx + 1);
    else { var keys = Object.keys(FLOWS); setFlow(keys[(keys.indexOf(flowKey) + 1) % keys.length]); }
  });

  function win(r, svg, title) {
    r.rect(14, 12, 332, 206, { fill: "#FFFFFF", fillStyle: "solid", seed: 2 });
    r.line(14, 36, 346, 36, { seed: 3 });
    ["#F24690", "#FFD84D", "#43B5CF"].forEach(function (c, i) { r.circle(30 + i * 14, 24, 8, { fill: c, fillStyle: "solid", strokeWidth: 1.2, seed: 4 + i }); });
    if (title) txt(svg, 340, 28, title, { size: 11, anchor: "end", fill: "#4A6A72" });
  }
  function lineRow(r, x, y, w, seed) { r.line(x, y, x + w, y, { strokeWidth: 3, roughness: 1, seed: seed || 9 }); }
  function pill(r, svg, x, y, w, color, label, seed) { r.rect(x, y, w, 18, { fill: color, fillStyle: "solid", strokeWidth: 1.6, seed: seed || 5 }); if (label) txt(svg, x + w / 2, y + 13, label, { size: 10.5, anchor: "middle" }); }
  function drawArt(kind) {
    var svg = document.getElementById("flowArt"); clear(svg);
    var r = R(svg);
    switch (kind) {
      case "import":
        ["MP3", "M4A", "WAV"].forEach(function (f, i) { var x = 40 + i * 52, y = 70 + (i % 2) * 14; r.path("M" + x + " " + y + " h30 l10 10 v44 h-40 z", { fill: ["#FDE3EF", "#E3F6FA", "#DDF3F7"][i], fillStyle: "solid", seed: 30 + i }); txt(svg, x + 20, y + 36, f, { size: 11, anchor: "middle", bold: true }); });
        r.rect(70, 160, 30, 46, { fill: "#F58AB8", fillStyle: "solid", seed: 40 }); r.path("M60 190 a25 25 0 0 0 50 0", { seed: 41 }); txt(svg, 125, 196, "或直接錄音", { size: 12, hand: true });
        r.path("M206 110 C230 96 250 96 266 108", { strokeWidth: 3, stroke: "#F24690", seed: 42 }); r.path("M258 98 l10 10 l-13 5", { strokeWidth: 3, stroke: "#F24690", seed: 43 });
        r.rect(276, 70, 66, 80, { fill: "#FFD84D", fillStyle: "hachure", seed: 44 }); txt(svg, 309, 168, "嘰哩呱啦", { size: 12, anchor: "middle", hand: true });
        break;
      case "asr":
        win(r, svg, "在這台電腦上處理");
        for (var i = 0; i < 18; i++) { var h = 10 + Math.abs(Math.sin(i * 1.7)) * 40; r.line(40 + i * 8, 110 - h / 2, 40 + i * 8, 110 + h / 2, { stroke: "#F24690", strokeWidth: 3, seed: 50 + i }); }
        r.path("M190 110 h30", { strokeWidth: 3, seed: 70 }); r.path("M212 102 l9 8 l-9 8", { strokeWidth: 3, seed: 71 });
        pill(r, svg, 232, 60, 40, "#8FD3E3", "心理師", 72); lineRow(r, 278, 69, 50, 73);
        pill(r, svg, 232, 92, 40, "#F9C3DC", "個案", 74); lineRow(r, 278, 101, 56, 75); lineRow(r, 278, 115, 34, 76);
        pill(r, svg, 232, 130, 40, "#8FD3E3", "心理師", 77); lineRow(r, 278, 139, 44, 78);
        r.rect(110, 172, 140, 30, { fill: "#DDF3F7", fillStyle: "solid", seed: 79 }); txt(svg, 180, 192, "錄音不上傳 ✓", { size: 13, anchor: "middle", hand: true });
        break;
      case "proof":
        win(r, svg, "2 校對");
        pill(r, svg, 30, 52, 40, "#8FD3E3", "心理師", 80); txt(svg, 78, 65, "今天想從哪裡開始聊呢？", { size: 12 });
        pill(r, svg, 30, 82, 40, "#F9C3DC", "個案", 81); txt(svg, 78, 95, "最近報告一直趕不完，", { size: 12 });
        r.rect(196, 82, 46, 18, { fill: "#FFF3B8", fillStyle: "solid", stroke: "#C72A6E", seed: 82 }); txt(svg, 200, 95, "睡不好", { size: 12 });
        txt(svg, 248, 95, "…", { size: 12 }); txt(svg, 196, 116, "▲ 請檢查", { size: 10.5, fill: "#C72A6E" });
        pill(r, svg, 30, 128, 40, "#8FD3E3", "心理師", 83); txt(svg, 78, 141, "聽起來你很焦慮…", { size: 12 });
        r.rect(30, 172, 300, 30, { fill: "#EAF7FA", fillStyle: "solid", seed: 84 }); r.path("M44 180 l12 7 l-12 7 z", { fill: INK, fillStyle: "solid", seed: 85 });
        r.line(70, 187, 250, 187, { strokeWidth: 3, seed: 86 }); r.circle(140, 187, 10, { fill: "#F24690", fillStyle: "solid", seed: 87 }); txt(svg, 290, 191, "1.25x", { size: 11, anchor: "middle", bold: true });
        break;
      case "export":
        r.rect(60, 20, 130, 186, { fill: "#fff", fillStyle: "solid", seed: 90 }); r.rect(60, 20, 130, 26, { fill: "#8FD3E3", fillStyle: "solid", seed: 91 }); txt(svg, 125, 38, "逐字稿.docx", { size: 11.5, anchor: "middle", bold: true });
        txt(svg, 72, 66, "心理師 1：…", { size: 11 }); txt(svg, 72, 86, "個案 1：…", { size: 11 }); txt(svg, 72, 106, "心理師 2：…", { size: 11 }); txt(svg, 72, 126, "個案 2：…", { size: 11 });
        lineRow(r, 72, 146, 100, 92); lineRow(r, 72, 162, 80, 93);
        r.rect(214, 52, 120, 110, { fill: "#FFF3B8", fillStyle: "solid", seed: 94 }); txt(svg, 274, 74, "匯出前檢查", { size: 13, anchor: "middle", hand: true });
        ["姓名已替換", "檔名不含真名", "未附原始錄音"].forEach(function (s, i) { r.path("M226 " + (92 + i * 22) + " l5 5 l9 -10", { stroke: "#1F8FA6", strokeWidth: 2.6, seed: 95 + i }); txt(svg, 246, 98 + i * 22, s, { size: 11 }); });
        break;
      case "tag":
        win(r, svg, "3 標記");
        [["#8FD3E3", "開放式問句", 52], ["#F58AB8", "情感反映", 92], ["#43B5CF", "重述", 132]].forEach(function (a, i) { lineRow(r, 30, a[2] + 9, 170 - i * 20, 100 + i); pill(r, svg, 214 - i * 20 + 10, a[2], 76, a[0], a[1], 103 + i); });
        txt(svg, 30, 186, "★", { size: 22, fill: "#FFD84D", bold: true }); txt(svg, 54, 184, "重要片段", { size: 12, hand: true });
        r.rect(140, 168, 120, 26, { fill: "#EAF7FA", fillStyle: "hachure", seed: 106 }); txt(svg, 200, 186, "活動：空椅", { size: 11.5, anchor: "middle" });
        break;
      case "chart":
        win(r, svg, "4 分析");
        r.arc(90, 128, 110, 110, -Math.PI / 2, 0.6, { fill: "#8FD3E3", fillStyle: "hachure", seed: 110 });
        r.arc(90, 128, 110, 110, 0.6, Math.PI * 1.5, { fill: "#F9C3DC", fillStyle: "zigzag", seed: 111 });
        [50, 80, 36, 64, 28].forEach(function (h, i) { r.rect(180 + i * 30, 190 - h, 20, h, { fill: ["#F58AB8", "#43B5CF", "#FFD84D", "#BFE7EF", "#8FD3E3"][i], fillStyle: "solid", seed: 112 + i }); });
        r.line(172, 190, 334, 190, { seed: 118 }); txt(svg, 250, 60, "技巧分布", { size: 12, anchor: "middle", hand: true });
        break;
      case "note":
        r.rect(40, 30, 160, 150, { fill: "#FFF3B8", fillStyle: "solid", seed: 120 }); txt(svg, 56, 58, "待釐清", { size: 14, hand: true, fill: "#C72A6E" });
        txt(svg, 56, 86, "這裡沉默很久，", { size: 12 }); txt(svg, 56, 106, "我該等嗎？", { size: 12 }); lineRow(r, 56, 130, 110, 121); lineRow(r, 56, 148, 80, 122);
        r.rect(214, 70, 120, 110, { fill: "#DDF3F7", fillStyle: "solid", seed: 123 }); txt(svg, 228, 96, "已回應 ✓", { size: 14, hand: true, fill: "#166B7C" }); lineRow(r, 228, 122, 90, 124); lineRow(r, 228, 140, 70, 125);
        break;
      case "share":
        r.path("M40 60 h120 a12 12 0 0 1 12 12 v50 a12 12 0 0 1 -12 12 h-80 l-20 18 v-18 h-20 a12 12 0 0 1 -12 -12 v-50 a12 12 0 0 1 12 -12z", { fill: "#E3F6FA", fillStyle: "solid", seed: 130 });
        txt(svg, 100, 102, "去識別 Word", { size: 13, anchor: "middle", hand: true });
        r.rect(204, 92, 110, 90, { fill: "#FFD84D", fillStyle: "hachure", seed: 131 }); r.path("M230 92 v-18 a29 29 0 0 1 58 0 v18", { strokeWidth: 3, seed: 132 }); txt(svg, 259, 146, ".gig", { size: 18, anchor: "middle", hand: true });
        txt(svg, 259, 202, "用密碼加密", { size: 12, anchor: "middle" });
        break;
      case "codebook":
        win(r, svg, "編碼簿");
        r.rect(30, 52, 110, 22, { fill: "#BFE7EF", fillStyle: "solid", seed: 140 }); txt(svg, 85, 68, "求助經驗", { size: 12, anchor: "middle" });
        [["被傾聽", 92], ["不想麻煩人", 124], ["找到資源", 156]].forEach(function (a, i) { r.path("M44 74 V" + (a[1] + 11) + " H70", { seed: 141 + i }); r.rect(70, a[1], 100, 22, { fill: "#EAF7FA", fillStyle: "solid", seed: 145 + i }); txt(svg, 120, a[1] + 15, a[0], { size: 11.5, anchor: "middle" }); });
        r.rect(200, 52, 130, 120, { fill: "#FFF3B8", fillStyle: "solid", seed: 150 }); txt(svg, 265, 74, "訪談大綱", { size: 13, anchor: "middle", hand: true }); lineRow(r, 214, 98, 100, 151); lineRow(r, 214, 118, 80, 152); lineRow(r, 214, 138, 94, 153);
        break;
      case "code":
        win(r, svg, "文本編碼");
        txt(svg, 30, 66, "受訪者：那時候其實", { size: 12 });
        r.rect(140, 54, 120, 18, { fill: "#FFE98A", fillStyle: "solid", seed: 160 }); txt(svg, 146, 66, "很怕麻煩別人", { size: 12 }); txt(svg, 262, 66, "，", { size: 12 });
        txt(svg, 30, 90, "所以都自己撐著。", { size: 12 });
        r.path("M200 76 v30", { stroke: "#BFE7EF", strokeWidth: 2.5, seed: 161 });
        pill(r, svg, 160, 108, 86, "#BFE7EF", "不想麻煩人", 162);
        r.rect(30, 146, 300, 54, { fill: "#FDE3EF", fillStyle: "solid", seed: 163 }); txt(svg, 42, 166, "備忘錄", { size: 12, hand: true }); txt(svg, 42, 188, "和第 2 位研究參與者很像？", { size: 11.5 });
        break;
      case "theme":
        r.circle(96, 110, 130, { fill: "#EAF7FA", fillStyle: "hachure", seed: 170 }); txt(svg, 96, 70, "主題：自己撐", { size: 13, anchor: "middle", hand: true });
        pill(r, svg, 56, 92, 80, "#BFE7EF", "不想麻煩人", 171); pill(r, svg, 50, 124, 92, "#BFE7EF", "習慣自己解決", 172);
        r.circle(262, 110, 130, { fill: "#DDF3F7", fillStyle: "hachure", seed: 173 }); txt(svg, 262, 70, "主題：被接住", { size: 13, anchor: "middle", hand: true });
        pill(r, svg, 226, 92, 72, "#43B5CF", "被傾聽", 174); pill(r, svg, 220, 124, 84, "#43B5CF", "找到資源", 175);
        break;
      case "quote":
        r.rect(40, 34, 280, 160, { fill: "#fff", fillStyle: "solid", seed: 180 }); txt(svg, 58, 76, "“", { size: 42, hand: true, fill: "#F24690" });
        txt(svg, 84, 84, "那時候其實很怕麻煩別人，", { size: 13 }); txt(svg, 84, 106, "所以都自己撐著。", { size: 13 });
        r.line(58, 128, 300, 128, { strokeWidth: 1.4, seed: 181 });
        pill(r, svg, 58, 142, 54, "#FFF3B8", "P03", 182); pill(r, svg, 120, 142, 70, "#E3F6FA", "00:12:48", 183); pill(r, svg, 198, 142, 96, "#EAF7FA", "第 2 次訪談", 184);
        txt(svg, 180, 184, "▶ 點一下回去聽", { size: 11.5, anchor: "middle", fill: "#4A6A72" });
        break;
      case "soap":
        win(r, svg, "歷程分析");
        [["S", "個案說了什麼", "#F9C3DC"], ["O", "我觀察到什麼", "#FFF3B8"], ["A", "我怎麼理解", "#DDF3F7"], ["P", "接下來怎麼做", "#BFE7EF"]].forEach(function (a, i) {
          var y = 48 + i * 41; r.rect(30, y, 28, 28, { fill: a[2], fillStyle: "solid", seed: 200 + i }); txt(svg, 44, y + 20, a[0], { size: 15, anchor: "middle", bold: true });
          txt(svg, 70, y + 12, a[1], { size: 12, hand: true }); lineRow(r, 70, y + 25, 250 - i * 34, 205 + i);
        });
        break;
      case "selfeval":
        r.rect(30, 34, 142, 150, { fill: "#DDF3F7", fillStyle: "solid", seed: 210 }); txt(svg, 101, 62, "做得好的地方", { size: 14, anchor: "middle", hand: true });
        txt(svg, 44, 92, "有等對方說完", { size: 12 }); lineRow(r, 44, 116, 110, 211); lineRow(r, 44, 136, 78, 212);
        r.rect(190, 34, 142, 150, { fill: "#FFF3B8", fillStyle: "solid", seed: 213 }); txt(svg, 261, 62, "可以改進的地方", { size: 14, anchor: "middle", hand: true });
        txt(svg, 204, 92, "這裡接得太快了", { size: 12 }); lineRow(r, 204, 116, 96, 214); lineRow(r, 204, 136, 112, 215);
        txt(svg, 181, 208, "預設不會匯出", { size: 13, anchor: "middle", hand: true, fill: "#C72A6E" });
        break;
      case "sessions":
        win(r, svg, "會談時間軸");
        [["第 1 次", [[90, 30, 0], [150, 50, 0], [250, 24, 1]]], ["第 2 次", [[96, 40, 0], [190, 34, 1], [262, 30, 1]]], ["第 3 次", [[110, 18, 0], [160, 46, 1], [240, 60, 1]]]].forEach(function (a, i) {
          var y = 66 + i * 38; txt(svg, 30, y + 4, a[0], { size: 12, bold: true }); r.line(84, y, 328, y, { strokeWidth: 1.4, seed: 220 + i });
          a[1].forEach(function (b, j) { r.rect(b[0], y - 9, b[1], 18, { fill: b[2] ? "#43B5CF" : "#F58AB8", fillStyle: "solid", strokeWidth: 1.6, seed: 224 + i * 4 + j }); });
        });
        r.rect(60, 178, 16, 16, { fill: "#F58AB8", fillStyle: "solid", seed: 238 }); txt(svg, 82, 191, "自己撐著", { size: 12 }); r.rect(190, 178, 16, 16, { fill: "#43B5CF", fillStyle: "solid", seed: 239 }); txt(svg, 212, 191, "開口求助", { size: 12 });
        break;
      case "casereport":
        ["1 基本資訊", "2 每次會談", "3 概念化與反思", "4 產出報告"].forEach(function (s, i) { r.rect(24, 36 + i * 42, 134, 28, { fill: ["#F9C3DC", "#FFF3B8", "#DDF3F7", "#BFE7EF"][i], fillStyle: "solid", seed: 240 + i }); txt(svg, 91, 55 + i * 42, s, { size: 12.5, anchor: "middle" }); });
        r.path("M168 114 h28", { strokeWidth: 3, stroke: "#F24690", seed: 246 }); r.path("M188 106 l9 8 l-9 8", { strokeWidth: 3, stroke: "#F24690", seed: 247 });
        r.rect(210, 22, 126, 184, { fill: "#fff", fillStyle: "solid", seed: 248 }); r.rect(210, 22, 126, 28, { fill: "#FFD84D", fillStyle: "solid", seed: 249 }); txt(svg, 273, 41, "個案報告.docx", { size: 11.5, anchor: "middle", bold: true });
        [68, 84, 116, 132, 164, 180].forEach(function (y, i) { lineRow(r, 224, y, [96, 70, 98, 84, 60, 92][i], 250 + i); });
        break;
      case "matrix":
        win(r, svg, "摘要表");
        ["", "被傾聽", "自己撐"].forEach(function (t, i) { if (t) txt(svg, [0, 132, 254][i], 58, t, { size: 12, anchor: "middle", bold: true }); });
        ["P01", "P02", "P03"].forEach(function (p, i) { var y = 68 + i * 46; txt(svg, 46, y + 24, p, { size: 12, anchor: "middle", bold: true });
          [72, 194].forEach(function (x, j) { r.rect(x, y, 120, 38, { fill: [["#DDF3F7", "#FDE3EF"], ["#fff", "#F9C3DC"], ["#BFE7EF", "#fff"]][i][j], fillStyle: "solid", strokeWidth: 1.4, seed: 260 + i * 2 + j }); if (!((i === 1 && j === 0) || (i === 2 && j === 1))) { lineRow(r, x + 12, y + 14, 90, 268 + i * 2 + j); lineRow(r, x + 12, y + 26, 60, 276 + i * 2 + j); } }); });
        break;
      case "rexport":
        [["引文報告", "#8FD3E3", "Word"], ["編碼明細", "#43B5CF", "CSV"], ["研究專案", "#FFD84D", ".gigp"]].forEach(function (a, i) {
          var x = 30 + i * 108; r.path("M" + x + " 50 h70 l18 18 v110 h-88 z", { fill: "#fff", fillStyle: "solid", seed: 190 + i }); r.rect(x + 10, 96, 68, 26, { fill: a[1], fillStyle: "solid", seed: 194 + i });
          txt(svg, x + 44, 114, a[2], { size: 13, anchor: "middle", bold: true }); txt(svg, x + 44, 200, a[0], { size: 12.5, anchor: "middle", hand: true });
        });
        break;
    }
  }
  setFlow("transcript");

  /* ---------- FEATURES ---------- */
  var FEATS = [
    { ic: "🎙️", bg: "#FDE3EF", t: "錄音與匯入", d: "把聲音帶進來。", items: [
      ["直接在 App 裡錄音", "用電腦的麥克風錄音並建立專案，錄音只存在你的電腦。"],
      ["常見的聲音和影片都能匯入", "MP3、M4A、WAV、FLAC、AAC，以及含聲音的 MP4、MOV、WebM、AVI；AVI 只會留下聲音。"],
      ["一次排好多個檔案", "批次匯入，電腦會一個接一個依序轉換。"],
      ["專案總覽與資料夾", "逐字稿多了，可以分資料夾放，在總覽一次看到每一份。"],
      ["封存專案", "做完的專案可以收起來，清單比較清爽，內容都還在，隨時能找回來。"],
      ["影片對照", "有錄影的專案，可以另開一個影片視窗，跟著播放器同步顯示（靜音）；只有聲音的，也能之後再連結影片。"],
      ["三份示範檔案", "第一次打開就能建立：一份逐字稿、一份編碼研究、一份個案報告，都是虛構內容，放心亂按。"]
    ] },
    { ic: "📝", bg: "#FFF3B8", t: "逐字稿與校對", d: "轉得出來，也要改得順手。", items: [
      ["在電腦上轉成繁體中文逐字稿", "主要針對繁體中文夾雜英文的對話，自動加上標點。"],
      ["自動分辨說話者", "告訴 App 有幾個人在說話，就會自動分好。完整模式可選個別諮商、伴侶諮商、團體諮商、諮商演練、質性訪談等類型，還會依聲音把句子分組，讓你一次確認一組。"],
      ["邊聽邊改", "點字跳播、0.5–2 倍速（聲音不變調），Enter 切段、段首 Backspace 併段，⌘Z（Windows 是 Ctrl+Z）隨時復原。"],
      ["「請檢查」標記", "辨識比較沒把握的字會特別標出來，讓你優先校對；標準可以在設定調整。"],
      ["同音字建議與個人字庫", "點一個字可以看同音／近音候選；常用的專有名詞、諮商術語可以加進自己的字庫，字庫也能用來提示辨識。疑似打錯的術語會出現「疑似：…？」的建議，一鍵採用。"],
      ["說話者整理", "改派、整份對調、合併說話者；同一人連續說的話可以合併成一輪，也能在任意處再分開。"],
      ["搜尋與取代", "在整份逐字稿裡找字、一次取代。"],
      ["快速移動與鎖定", "長逐字稿旁邊有時間刻度，點一下或拖動就能快速移動；校對完可以鎖定，避免不小心改到。"]
    ] },
    { ic: "🏷️", bg: "#DDF3F7", t: "演練與學習", d: "把每次演練變成學習素材。", items: [
      ["助人技巧標記", "內建技巧清單，可以自己新增、排序、改顏色，也能匯入匯出整份清單。"],
      ["重要片段與書籤", "替關鍵時刻打星號，之後可以只匯出這些片段。"],
      ["活動時段", "標出空椅、角色扮演等活動的起訖，圖表可以分開比較。"],
      ["段落與整場筆記", "筆記可以標成「待釐清」或「已回應」。"],
      ["非語言與沉默", "可以標記非語言線索，圖表也會找出較長的沉默。"]
    ] },
    { ic: "🌱", bg: "#FFF3B8", t: "歷程分析與個案報告", d: "寫下你怎麼理解這段會談。", items: [
      ["歷程分析（SOAP）", "照著四段提示寫，和逐字稿放在同一頁。"],
      ["心理師自評", "寫下做得好和可以改進的地方，預設不會匯出，要自己勾選。"],
      ["歷程研究", "把同一位個案的多次會談放在一起，看主題怎麼隨時間變化。"],
      ["會談時間軸", "多次會談上下排開，看每個編碼在什麼時候出現。"],
      ["個案報告", "照四步填：基本資訊、每次會談、概念化與反思、產出報告，匯出成 Word。寫過的歷程分析和自評會自動帶入，沒寫的地方留空白。"]
    ] },
    { ic: "📊", bg: "#E3F6FA", t: "分析圖表", d: "用圖看見對話的樣子，只描述、不診斷。", items: [
      ["說話者時間軸與發言比例", "誰在什麼時候說話、各說了多少；點圖就能跳到那一段。"],
      ["發言輪與沉默", "發言輪數、平均每輪長度，以及可調門檻的沉默區間。"],
      ["技巧統計", "各種助人技巧出現的次數與分布。"],
      ["情緒詞彙圖", "只數情緒相關的詞出現幾次，不判斷情緒；詞彙表可以自己編輯。"],
      ["特徵詞與用語習慣", "這場對話特別常出現的詞，以及每個人的口頭語、句尾語助詞。"],
      ["語速與音量", "看看說話速度與音量在會談中的變化。"],
      ["圖表帶出去", "圖表可以複製（免費）或匯出成圖片、CSV。"]
    ] },
    { ic: "🔍", bg: "#EAF7FA", t: "質性研究", d: "從編碼到引文報告，都找得回出處。", items: [
      ["編碼簿", "樹狀編碼簿，可放訪談大綱，能在其他研究專案匯入沿用。"],
      ["文本編碼與備忘錄", "選取文字加上編碼，隨手寫備忘錄；編碼時也能邊聽錄音。"],
      ["類別與主題", "把編碼歸納成類別、主題。"],
      ["引文附來源", "每則引文都有代號、時間碼和出處，可以回去聽原音。"],
      ["研究參與者屬性與矩陣查詢", "替研究參與者加上屬性（可匯入 CSV），交叉看各屬性和編碼的關係。"],
      ["熱點圖與引文並排", "編碼 × 個案、編碼 × 會談次數，點格子就看到引文；也能把每個人的引文並排著讀。"],
      ["摘要表", "每位參與者在每個編碼說了什麼，各寫一小段，排成一張表，可以匯出 Word 或 CSV。"],
      ["編碼一起出現", "看哪些編碼常在同一個地方出現，點數字就能讀兩邊的引文。"],
      ["兩位編碼者", "各自編碼後合併，看兩人的一致程度（Cohen's kappa）和不一致的地方，再逐處決定採用哪一個。"]
    ] },
    { ic: "📤", bg: "#FDE3EF", t: "匯出與分享", d: "可以直接匯出一份逐字稿，其他用免費序號解鎖。", items: [
      ["Word 逐字稿", "對話式逐字稿，每位說話者各自編號，附時間碼。"],
      ["三欄諮商分析表", "Word 或 Markdown，方便寫作業、準備督導。"],
      ["文字檔", "時間軸版、對話式 TXT，和含筆記的 Markdown。"],
      ["給 AI 分析的文字檔", "已套用去識別規則的版本，方便貼給 AI 工具。"],
      ["字幕", "字幕檔（.srt），或直接做成有字幕的影片，可以選能開關的，或固定在畫面上。"],
      ["研究成果", "引文報告（Word／Markdown）、編碼明細與次數表（CSV）。"],
      ["帶去 NVivo", "把研究專案存成 .qdpx，在 NVivo 接著分析；逐字稿、編碼、引文、個案和備忘錄都在，不含錄音。"],
      ["加密分享檔", ".gig（逐字稿專案）與 .gigp（研究專案）用密碼加密，含音檔，對方用嘰哩呱啦開啟，Mac 和 Windows 可以互相打開。"]
    ] },
    { ic: "🔒", bg: "#DDF3F7", t: "隱私與資料管理", d: "資料留在你手上。", items: [
      ["全程在你的電腦上", "轉逐字稿、分析都在本機完成，錄音與逐字稿不上傳，App 裡沒有使用行為追蹤。"],
      ["替逐字稿加密", "設定後，逐字稿、標記和筆記都會加密，另外給你一組復原碼；錄音和影片建議用電腦內建的硬碟加密。"],
      ["匯出前去識別檢查", "8 項確認清單，加上可自訂的替換規則。"],
      ["保留期限提醒", "替專案設定保留期限，到期提醒你處理。"],
      ["刪除", "刪除專案會一併清掉相關紀錄，並盡量覆寫錄音檔。"],
      ["完整備份（免費）", "整份資料備份到你選的資料夾；如果選到會同步雲端的資料夾，App 會提醒你。"],
      ["從備份還原", "換電腦或出問題時，在設定裡選備份就能放回來。"]
    ] }
  ];
  var grid = document.getElementById("featGrid");
  FEATS.forEach(function (c) {
    var cat = document.createElement("details"); cat.className = "fcat";
    var h = '<summary><span class="fcat-ic" style="background:' + c.bg + '" aria-hidden="true">' + c.ic + '</span><span class="fcat-t"><h3>' + c.t + '</h3><span class="fdesc">' + c.d + "</span></span></summary><ul>";
    c.items.forEach(function (it) { h += "<li><strong>" + it[0] + "</strong>" + it[1] + "</li>"; });
    cat.innerHTML = h + "</ul>"; grid.appendChild(cat);
  });
  var expandBtn = document.getElementById("expandAll");
  expandBtn.addEventListener("click", function () {
    var items = grid.querySelectorAll("details");
    var anyClosed = Array.prototype.some.call(items, function (d) { return !d.open; });
    items.forEach(function (d) { d.open = anyClosed; });
    expandBtn.textContent = anyClosed ? "全部收合" : "全部展開";
  });

  /* ---------- SUPPORT ---------- */
  if (/^https:\/\//.test(CFG.SUPPORT_URL || "")) {
    document.querySelector("[data-support-link]").href = CFG.SUPPORT_URL;
    document.getElementById("support").hidden = false;
  }

  /* ---------- LICENSE FORM ---------- */
  document.querySelectorAll("[data-form-link]").forEach(function (a) { if (CFG.FORM_VIEW_URL) a.href = CFG.FORM_VIEW_URL; });
  var form = document.getElementById("licenseForm");
  
  function mailtoUrl(f) {
    var body = ["你好，我想申請嘰哩呱啦的序號。", "", "姓名：" + f.name, "Email：" + f.email, "裝置碼：" + f.device, "方案：" + CFG.PLAN_LABEL];
    if (f.note) body.push("備註：" + f.note);
    body.push("", "（這些資料只用來寄送和重新核發序號。）");
    return "mailto:" + CFG.CONTACT_EMAIL + "?subject=" + encodeURIComponent(CFG.MAIL_SUBJECT || "嘰哩呱啦 序號申請") + "&body=" + encodeURIComponent(body.join("\n"));
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var err = document.getElementById("formErr"), ok = document.getElementById("formOk");
    var btn = form.querySelector('button[type="submit"]');
    err.textContent = ""; ok.textContent = ""; ok.classList.remove("big");
    var f = { name: form.name.value.trim(), email: form.email.value.trim(), device: form.device.value.trim(),
      note: form.note.value.trim() };
    var problems = [];
    [["name", !f.name, "請填姓名"], ["email", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email), "請填正確的 Email"],
     ["device", !f.device, "請填裝置碼"]].forEach(function (c) {
      form[c[0]].setAttribute("aria-invalid", c[1] ? "true" : "false");
      if (c[1]) problems.push(c[2]);
    });
    if (problems.length) { err.textContent = problems.join("；") + "。"; return; }
    if (!CFG.FORM_ENDPOINT) {
      window.location.href = mailtoUrl(f);
      ok.textContent = "正在開啟你的郵件 App。如果沒有跳出來，請直接寄信到 " + CFG.CONTACT_EMAIL + "，附上上面的資料。";
      return;
    }
    var map = CFG.FORM_FIELDS || {};
    var params = new URLSearchParams();
    params.append(map.name, f.name); params.append(map.email, f.email); params.append(map.device, f.device);
    params.append(map.plan, CFG.PLAN_VALUE);
    var note = (CFG.NOTE_TAG || "") + f.note; if (note) params.append(map.note, note);
    btn.disabled = true; btn.textContent = "送出中…";
    // Google 表單不允許跨網域讀回應，所以用 no-cors：送得出去就當成功，連不上（例如離線）才走備援。
    fetch(CFG.FORM_ENDPOINT, { method: "POST", mode: "no-cors", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: params.toString() })
      .then(function () {
        if (window.giliTrack) window.giliTrack("license_apply");
        form.reset();
        ok.classList.add("big");
        ok.textContent = "謝謝你！申請已經送出，我們會用 Email 把序號寄給你。幾天內沒收到的話，請寫信到 " + CFG.CONTACT_EMAIL + "。";
      })
      .catch(function () {
        err.innerHTML = "";
        err.appendChild(document.createTextNode("沒有送出成功（可能是網路問題）。正在改用 Email 開啟，也可以"));
        var a = document.createElement("a"); a.href = CFG.FORM_VIEW_URL || "#"; a.target = "_blank"; a.rel = "noopener"; a.textContent = "直接開啟申請表單";
        err.appendChild(a); err.appendChild(document.createTextNode("（「方案」請選「活動方案」，不用付款）。"));
        window.location.href = mailtoUrl(f);
      })
      .then(function () { btn.disabled = false; btn.textContent = "送出申請"; });
  });
})();
