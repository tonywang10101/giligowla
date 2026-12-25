/*
 * 嘰哩呱啦 landing page 設定 —— 要改連結或表單，只改這個檔案。
 */
window.GILI_CONFIG = {
  // 首頁安裝區的兩個下載按鈕，按了直接下載安裝檔。
  // 連結裡有版本號：每次發新版都要改，index.html 的同兩個連結和版本號也要一起改。
  // 其他頁面的「免費下載」是跳到首頁的安裝區，不用改。
  MAC_DOWNLOAD_URL: "https://github.com/tonywang10101/giligowla/releases/download/v1.1.0/GiLiGowLa_1.1.0_aarch64.dmg",
  WINDOWS_DOWNLOAD_URL: "https://github.com/tonywang10101/giligowla/releases/download/v1.1.0/GiLiGowLa_1.1.0_x64-setup.exe",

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
  // 方案選項：必須和 Google 表單的選項文字完全相同
  PLAN_VALUES: [
    "一般方案・月繳（NT$300／月）",
    "一般方案・年繳（NT$3,000／年）",
    "學生方案・月繳（NT$150／月）",
    "學生方案・年繳（NT$1,500／年）"
  ],

  // 聯絡信箱與 mailto 備援信的主旨
  CONTACT_EMAIL: "giligowla.tool@gmail.com",
  MAIL_SUBJECT: "嘰哩呱啦 序號申請"
};
