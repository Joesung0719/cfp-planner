// 試用期限：只改下面這一行（YYYY-MM-DD，台灣時間當天 23:59:59 止）。
var TRIAL_EXPIRES = "2027-01-03";
(function () {
  var end = new Date(TRIAL_EXPIRES + "T23:59:59+08:00").getTime();
  var left = Math.ceil((end - Date.now()) / 86400000);
  window.TRIAL = {
    expires: TRIAL_EXPIRES,
    expired: !(end > Date.now()),
    daysText: left > 0 ? "剩 " + left + " 天" : "已結束",
    contact: "請聯絡提供此連結給你的規劃人。"
  };
})();
