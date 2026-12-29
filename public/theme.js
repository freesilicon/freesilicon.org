// Apply the saved theme before the browser paints the page.
try {
  const saved = localStorage.getItem("fs-theme");
  if (saved === "light" || saved === "dark" || saved === "system") {
    document.documentElement.dataset.theme = saved;
  }
} catch {
  // Storage may be disabled; keep the system theme.
}
