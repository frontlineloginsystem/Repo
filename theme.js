// Runs before the page is drawn, so the right theme shows from the first moment.
(function () {
  var saved;
  try { saved = localStorage.getItem("theme"); } catch { saved = null; }
  var light = saved ? saved === "light" : matchMedia("(prefers-color-scheme: light)").matches;
  document.documentElement.dataset.theme = light ? "light" : "dark";
})();
