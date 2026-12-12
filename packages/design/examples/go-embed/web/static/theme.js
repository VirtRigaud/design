// Theme toggle. With no data-theme on <html> the page follows the system
// setting; a click stores an explicit choice under the key the React package
// uses too. A file rather than an inline script, so the page keeps a strict CSP.
(function () {
  var root = document.documentElement;
  var key = "virtrigaud-theme";
  try {
    var stored = localStorage.getItem(key);
    if (stored === "light" || stored === "dark") root.dataset.theme = stored;
  } catch (e) {}
  var mq = matchMedia("(prefers-color-scheme: dark)");
  var btn = document.getElementById("theme");
  var logo = document.getElementById("logo");
  function dark() {
    return root.dataset.theme ? root.dataset.theme === "dark" : mq.matches;
  }
  function sync() {
    btn.textContent = dark() ? "Light theme" : "Dark theme";
    logo.src = "/static/vendor/logos/virtrigaud-inline-" + (dark() ? "dark" : "light") + ".svg";
  }
  btn.addEventListener("click", function () {
    root.dataset.theme = dark() ? "light" : "dark";
    try {
      localStorage.setItem(key, root.dataset.theme);
    } catch (e) {}
    sync();
  });
  mq.addEventListener("change", sync);
  sync();
})();
