"use strict";
const menu = document.getElementById("menu"),
  navigation = document.getElementById("navigation");
function closeMenu() {
  navigation.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
}
document.addEventListener("click", event => {
  if (!event.target.closest(".nav-menu")) closeMenu();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    closeMenu();
    menu.focus();
  }
});
matchMedia("(max-width: 640px)").addEventListener("change", closeMenu);
menu.addEventListener("click", () => {
  const open = navigation.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});
if (
  "IntersectionObserver" in window &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  for (const demo of document.querySelectorAll("video")) {
    let resumeDemo = true;
    new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        if (demo.currentTime) resumeDemo = !demo.paused;
        demo.pause();
      } else if (resumeDemo) demo.play().catch(() => {});
    }).observe(demo);
  }
}
window.addEventListener("hashchange", closeMenu);
