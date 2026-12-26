// The script in index.html picks the first theme: a saved choice, or else the system setting.
// This file runs the button and follows system changes until the visitor makes a choice.
const themeButton = document.querySelector(".theme");
const themeColor = document.querySelector('meta[name="theme-color"]');
const systemDark = matchMedia("(prefers-color-scheme: dark)");

function savedTheme() {
  try { return localStorage.getItem("theme"); } catch { return null; }
}

function showTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeColor.content = theme === "dark" ? "#000000" : "#e6eef0";
  themeButton.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
}

themeButton.addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  showTheme(theme);
  try { localStorage.setItem("theme", theme); } catch {}
});
systemDark.addEventListener("change", () => {
  if (!savedTheme()) showTheme(systemDark.matches ? "dark" : "light");
});
showTheme(document.documentElement.dataset.theme);
themeButton.hidden = false;
