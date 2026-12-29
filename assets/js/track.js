/*
 * 官網的 Google Analytics 專用事件。只送事件名稱，不送表單內容或任何個人資料。
 *   download_mac      按了「下載 Mac 版」
 *   download_windows  按了 Windows 的商店按鈕或安裝檔連結（兩種都算，總數看這個）
 *   download_windows_store  其中按的是 Microsoft Store
 *   download_page     按了「免費下載」（跳到首頁安裝區，還沒開始下載）
 *   license_apply     序號申請真的送出（由 main.js 在送出成功後呼叫）
 */
(function () {
  "use strict";
  window.giliTrack = function (name) {
    // 追蹤碼被擋掉時也不能影響頁面，所以失敗就略過。
    try { if (typeof window.gtag === "function") window.gtag("event", name, { send_to: "G-BJSFE95XPJ" }); } catch (e) { /* 略過 */ }
  };
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-download], [data-win-download]");
    if (!a) return;
    if (a.hasAttribute("data-win-download")) {
      window.giliTrack("download_windows");
      if (a.getAttribute("data-win-download") === "store") window.giliTrack("download_windows_store");
    }
    else window.giliTrack(a.getAttribute("data-download") === "mac" ? "download_mac" : "download_page");
  });
})();
