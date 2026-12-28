(() => {
  const system = matchMedia("(prefers-color-scheme: dark)");
  const key = "robotics-theme";
  let preference;
  try { preference = localStorage.getItem(key); } catch {}

  function apply(requested = preference) {
    const current = system.matches ? "dark" : "light";
    preference = requested === current ? null : requested;
    try {
      if (preference) localStorage.setItem(key, preference);
      else localStorage.removeItem(key);
    } catch { /* Keep the in-memory preference when storage is unavailable. */ }
    const theme = preference || current;
    document.documentElement.dataset.theme = theme;
    document.querySelector(".theme-toggle")?.setAttribute("aria-pressed", String(theme === "dark"));
  }
  apply();
  system.addEventListener("change", () => apply());
  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".theme-toggle");
    if (!toggle) return;
    toggle.innerHTML = `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">
      <path class="moon" d="M21 13a9 9 0 0 1-10-10A9 9 0 1 0 21 13Z"/>
      <g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></g>
    </svg>`;
    apply();
    toggle.hidden = false;
    toggle.addEventListener("click", () => apply(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
  });
})();
