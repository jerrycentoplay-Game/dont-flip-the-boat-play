// 旧的一版。从手机存着的旧网页来的，重新打开最新的
(function () {
  if (sessionStorage.getItem("flipboat.stub")) return;
  sessionStorage.setItem("flipboat.stub", "1");
  location.replace(location.pathname + "?v=" + Date.now());
})();
