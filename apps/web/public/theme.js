/* global window, document, localStorage */
// Set before the first paint on both the portfolio and the printable résumé.
(() => {
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const root = document.documentElement;
  function applyTheme() {
    let theme;
    try {
      theme = localStorage.getItem("levi-theme");
    } catch {
      // Storage is optional. Use the system preference when it is unavailable.
    }
    root.dataset.theme = theme === "light" || theme === "dark" ? theme : system.matches ? "dark" : "light";
  }
  applyTheme();
  system.addEventListener("change", applyTheme);
})();
