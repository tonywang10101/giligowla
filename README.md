# 嘰哩呱啦 GiLiGowLa — 產品介紹網站（landing page）

純 HTML／CSS／原生 JavaScript，沒有建置步驟。目前**只在本機**，尚未發布。

## 本機預覽

```bash
cd giligowla-site
python3 -m http.server 8765
# 瀏覽器打開 http://localhost:8765/
```

## 檔案結構

| 路徑 | 內容 |
|---|---|
| `index.html` | 整頁內容（Hero、互動示範、三種用法、功能清單、隱私、安裝、價格、申請表單、FAQ） |
| `assets/js/config.js` | **所有設定都在這裡**（見下方） |
| `assets/js/main.js` | 互動示範的虛構資料、三種用法的步驟、功能清單內容、表單送出邏輯 |
| `assets/css/style.css` | 樣式（手繪多巴胺風、RWD 360–1920px、prefers-reduced-motion） |
| `assets/vendor/rough.js` | Rough.js 4.6.6（MIT，手繪風圖表），已放在本機，不走 CDN |
| `assets/fonts/huninn-subset.woff2` | 標題字型「粉圓 Huninn」（SIL OFL 1.1，授權見 `Huninn-OFL.txt`），只含頁面用到的字 |
| `assets/img/og.png` | 分享預覽圖 1200×630（由 `og.html` 截圖產生） |
| `scripts/subset-font.sh` | 改了頁面文字後重跑，重新產生字型子集（否則新字會用系統字型顯示） |

## 設定（assets/js/config.js）

- `DOWNLOAD_URL`：所有「下載」按鈕的連結，預設 `https://github.com/tonywang10101/giligowla/releases/latest`。
- `FORM_ENDPOINT`：序號申請表單送到哪裡。現在是 Google 表單的 `formResponse` 網址，網頁用 POST（no-cors）送出後顯示感謝訊息；連不上時改開預填好的 Email（mailto）。**清空它**就會一律改用 mailto。
- `FORM_VIEW_URL`：Google 表單填寫頁，頁面上「直接開啟申請表單」的備用連結。
- `FORM_FIELDS`：網頁欄位對應的 Google 表單 `entry.xxxx` 編號（姓名、Email、裝置碼、方案、備註）。改了表單題目要一起更新。
- `PLAN_VALUES`：方案選項文字，必須和 Google 表單選項**一字不差**，否則該題會是空的。
  目前四個選項：「一般方案・月繳（NT$300／月）」「一般方案・年繳（NT$3,000／年）」「學生方案・月繳（NT$150／月）」「學生方案・年繳（NT$1,500／年）」。選到「學生方案」開頭的選項時，表單提示與送出後的感謝訊息會提醒另外寄學生證。
- `CONTACT_EMAIL` / `MAIL_SUBJECT`：聯絡信箱與 mailto 備援信主旨。

注意：
- Google 表單要先在表單設定裡**開始接受回覆**，並關閉「需要登入」，網頁送出才會成功。no-cors 看不到回應內容，所以表單關閉回覆時，網頁仍會顯示「已送出」；上線前請手動測一次並到表單後台確認收到。
- 表單送出是這個頁面唯一會連到外部的動作（docs.google.com），沒有分析或追蹤程式。

## 之後發布到 GitHub Pages（經 Tony 同意後才做）

1. 建立公開 repo（例如 `tonywang10101/giligowla`），把這個資料夾的內容放到 repo 根目錄（`_work/`、`_preview/` 已在 .gitignore）。repo 裡不要放 App 原始碼或任何測試資料。
2. Settings → Pages → Source 選「Deploy from a branch」，branch 選 `main`、資料夾 `/ (root)`。網址會是 `https://tonywang10101.github.io/giligowla/`。
3. 發 dmg：在同一個 repo 的 Releases 上傳，並在說明貼上 SHA-256（`shasum -a 256 GiLiGowLa_*.dmg`）。下載按鈕連到 `releases/latest` 會自動指向最新版。
4. `og:image` 目前是相對路徑；上線後建議改成完整網址（例如 `https://tonywang10101.github.io/giligowla/assets/img/og.png`），社群平台才抓得到。
5. 若要開 Issues 收回饋，請加上「請勿貼任何個案資料」的提醒，或改用表單。

## 配色與方案（Tony 12/16）

- 配色參考 Tony 提供的藍綠色／桃紅色插畫配色：土耳其藍 #43B5CF、洋紅 #F24690、陽光黃 #FFD84D、腮紅粉、淺藍 #BFE7EF、近白底 #FCFEFD；文字用深青綠 #143A43。粉紅色按鈕用同色系較深的 #C72A6E 配白字，因為亮洋紅配深字或白字都不到 WCAG AA。只參考顏色，沒有使用該圖的字樣、標語或角色。
- 方案：一般 NT$300／月或一年 NT$3,000；學生 NT$150／月或一年 NT$1,500。一年方案一次付清，以 10 個月計價。

## 內容原則

- 示範畫面的人物與對話都是虛構的；不放真實個案、訪談或課程資料。
- 只寫 App 目前真的有的功能；Windows 標示「開發中」。
