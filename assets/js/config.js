/*
 * 嘰哩呱啦 landing page 設定 —— 要改連結或表單，只改這個檔案。
 */
window.GILI_CONFIG = {
  // 首頁安裝區的兩個下載按鈕，按了直接下載安裝檔。
  // 連結裡有版本號：每次發新版都要改，index.html 的同兩個連結和版本號也要一起改。
  // 其他頁面的「免費下載」是跳到首頁的安裝區，不用改。
  MAC_DOWNLOAD_URL: "https://github.com/tonywang10101/giligowla/releases/download/v1.3.14/GiLiGowLa_1.3.14_aarch64.dmg",
  // Windows 主要按鈕是 Microsoft Store（連結沒有版本號，不用改），WINDOWS_DOWNLOAD_URL 是旁邊備用的安裝檔。
  WINDOWS_STORE_URL: "https://apps.microsoft.com/detail/9nbc84zx2464",
  WINDOWS_DOWNLOAD_URL: "https://github.com/tonywang10101/giligowla/releases/download/v1.3.14/GiLiGowLa_1.3.14_x64-setup.exe",

  // 序號申請表單（Google 表單）。網頁會用 POST 把資料送到 formResponse。
  // 留空 = 改成按送出時開啟預先填好的 Email（mailto:）。
  FORM_ENDPOINT: "https://docs.google.com/forms/d/e/1FAIpQLSeTY-1nwsTYj3MMoowkXz7g70kDBO1at9QMIlnKYI_K0zD7OA/formResponse",
  // 備用：Google 表單本身的填寫頁（頁面上的「直接開啟申請表單」連結）
  FORM_VIEW_URL: "https://docs.google.com/forms/d/e/1FAIpQLSeTY-1nwsTYj3MMoowkXz7g70kDBO1at9QMIlnKYI_K0zD7OA/viewform",
  // 網頁欄位 → Google 表單題目的 entry 編號。改了表單題目要一起更新。
  FORM_FIELDS: {
    name: "entry.974153484",     // 姓名
    email: "entry.1757054481",   // Email
    device: "entry.1600529100",  // 裝置碼
    plan: "entry.705778997",     // 方案（值必須和表單選項一字不差）
    note: "entry.1225954931"     // 備註（選填）
  },
  // 公開測試期間全部免費，網頁不再讓人選方案，但表單的「方案」是必填，還是要送一個值。
  // 這個值必須和 Google 表單的選項一字不差，否則 Google 會退回整筆申請，而網頁看不到錯誤。
  // 「備注」照表單上的寫法，不要改字。表單改選項文字時，這裡要一起改。
  PLAN_VALUE: "活動方案x備注說明",
  // 加在備註最前面，讓試算表看得出這筆是免費申請。
  NOTE_TAG: "【公開測試免費申請】",
  // 改用 Email 申請時，信裡寫的方案名稱
  PLAN_LABEL: "公開測試免費序號（3 個月）",

  // 贊助頁網址（https 開頭）。留空 = 首頁不顯示贊助區塊。
  // Portaly 頁面能收贊助之後，填 "https://portaly.cc/giligowla/support"；index.html 的品項和金額要和那邊一致。
  SUPPORT_URL: "",

  // 聯絡信箱與 mailto 備援信的主旨
  CONTACT_EMAIL: "giligowla.tool@gmail.com",
  MAIL_SUBJECT: "嘰哩呱啦 序號申請"
};
