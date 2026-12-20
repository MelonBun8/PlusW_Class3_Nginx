// =========================================================
// DARK MODE — reads a saved choice from localStorage, falling
// back to the visitor's system preference on their first visit.
// The chosen theme is stored on <html data-theme="..."> and the
// CSS (see [data-theme="dark"] in style.css) does the rest.
// =========================================================
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
  themeToggle.setAttribute(
    "aria-label",
    theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
  );
}

// Decide the starting theme: a saved choice wins; otherwise ask the OS.
const savedTheme = localStorage.getItem("theme");
const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme || (systemPrefersDark ? "dark" : "light"));

themeToggle.addEventListener("click", () => {
  const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
});

// =========================================================
// NAV TOGGLE — shows/hides the mobile menu
// =========================================================
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", isOpen);
});

// Close the mobile menu automatically once a link is tapped,
// so the menu doesn't stay open after navigating to a section.
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// =========================================================
// CONTACT FORM — there is no backend yet (that comes later
// in the lab, in Stage 6, where /api/ gets proxied to a
// backend on port 3000). For now we just validate on the
// client and show a friendly confirmation message.
// =========================================================
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    formStatus.textContent = "Please fill in every field before sending.";
    formStatus.style.color = "#ff7f6b";
    return;
  }

  // In a real deployment this would POST to something like /api/contact.
  formStatus.textContent = `Thanks, ${name}! Your message has been noted.`;
  formStatus.style.color = "#0a6e6e";
  contactForm.reset();
});

// =========================================================
// FOOTER YEAR — keeps the copyright year current automatically
// =========================================================
document.getElementById("year").textContent = new Date().getFullYear();