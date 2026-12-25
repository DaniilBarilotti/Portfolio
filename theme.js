// Runs in <head> before the first paint, on every page: applies the saved colour mode and accent.
(function () {
  "use strict";
  var root = document.documentElement;
  var mode = null, accent = null;
  try {
    mode = localStorage.getItem("site_mode");
    accent = localStorage.getItem("site_accent");
  } catch (e) {}
  if (mode !== "light" && mode !== "dark") {
    mode = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }
  root.dataset.mode = mode;
  root.dataset.accent = accent || "blue";
})();
