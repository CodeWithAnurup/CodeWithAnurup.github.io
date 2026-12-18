/* ==========================================================================
   Main Portfolio Script (Theme Toggle, Mobile Navbar, Footer Year)
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeIcon = themeToggleBtn?.querySelector(".theme-icon");
  const navToggleBtn = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const yearSpan = document.getElementById("current-year");

  // 1. Set current year in footer
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }

  // 2. Initialize Dark / Light Theme from localStorage or system preference
  const THEME_KEY = "portfolio-theme";
  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute("aria-pressed", String(isDark));
      themeToggleBtn.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
    }
    if (themeIcon) {
      themeIcon.textContent = isDark ? "☀️" : "🌙";
    }
  };

  const savedTheme = localStorage.getItem(THEME_KEY);
  const prefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  themeToggleBtn?.addEventListener("click", () => {
    const nextTheme =
      root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem(THEME_KEY, nextTheme);
  });

  // 3. Mobile Navigation Toggle
  const closeNavMenu = () => {
    if (!navMenu || !navToggleBtn) return;
    navMenu.classList.remove("is-open");
    navToggleBtn.setAttribute("aria-expanded", "false");
  };

  navToggleBtn?.addEventListener("click", () => {
    if (!navMenu) return;
    const isOpen = navMenu.classList.toggle("is-open");
    navToggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // Close mobile menu when a navigation link is clicked
  navMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNavMenu);
  });

  // Close mobile menu on Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeNavMenu();
    }
  });
});
