// =============================================
// THEME COLORS
// =============================================
const themes = [
  {
    name: "بنفسجي",
    primary: "#8b5cf6",
    secondary: "#a78bfa",
    accent: "#c084fc",
  },
  { name: "أزرق", primary: "#3b82f6", secondary: "#06b6d4", accent: "#6366f1" },
  { name: "أخضر", primary: "#10b981", secondary: "#34d399", accent: "#06b6d4" },
  {
    name: "برتقالي",
    primary: "#f97316",
    secondary: "#f59e0b",
    accent: "#ef4444",
  },
  { name: "وردي", primary: "#ec4899", secondary: "#f43f5e", accent: "#a855f7" },
  { name: "أحمر", primary: "#ef4444", secondary: "#f97316", accent: "#eab308" },
  {
    name: "رمادي",
    primary: "#64748b",
    secondary: "#475569",
    accent: "#334155",
  },
  {
    name: "سماوي",
    primary: "#06b6d4",
    secondary: "#0ea5e9",
    accent: "#6366f1",
  },
];

function hexToRgb(hex) {
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ].join(", ");
}

function applyTheme(idx) {
  const t = themes[idx];
  const root = document.documentElement;
  root.style.setProperty("--primary", t.primary);
  root.style.setProperty("--secondary", t.secondary);
  root.style.setProperty("--accent", t.accent);
  root.style.setProperty("--primary-rgb", hexToRgb(t.primary));
  root.style.setProperty("--secondary-rgb", hexToRgb(t.secondary));
  root.style.setProperty("--accent-rgb", hexToRgb(t.accent));
  document
    .querySelectorAll(".color-swatch")
    .forEach((s, i) => s.classList.toggle("active", i === idx));
  localStorage.setItem("themeIdx", idx);
}

// Build color swatches
const grid = document.getElementById("theme-colors-grid");
themes.forEach((t, i) => {
  const sw = document.createElement("div");
  sw.className = "color-swatch";
  sw.style.background = `linear-gradient(135deg, ${t.primary}, ${t.secondary})`;
  sw.title = t.name;
  sw.innerHTML = '<i class="fa-solid fa-check swatch-check"></i>';
  sw.onclick = () => applyTheme(i);
  grid.appendChild(sw);
});

// Load saved theme
const savedThemeIdx = parseInt(localStorage.getItem("themeIdx") || "0");
applyTheme(savedThemeIdx);

// =============================================
// DARK MODE
// =============================================
const html = document.documentElement;

function setDark(dark) {
  html.classList.toggle("dark", dark);
  localStorage.setItem("theme", dark ? "dark" : "light");
  // Update all toggle circles
  document.querySelectorAll(".toggle-circle").forEach((circle) => {
    const sun = circle.querySelector(".fa-sun");
    const moon = circle.querySelector(".fa-moon");
    if (sun) sun.style.opacity = dark ? "0" : "1";
    if (moon) moon.style.opacity = dark ? "1" : "0";
    circle.style.transform = dark ? "translateX(28px)" : "translateX(0)";
  });
}

document.getElementById("theme-toggle-button").onclick = () =>
  setDark(!html.classList.contains("dark"));

// Load saved mode (default dark)
const savedMode = localStorage.getItem("theme");
setDark(savedMode !== "light");

// =============================================
// MOBILE MENU
// =============================================
document.getElementById("mobileMenuToggle").onclick = () => {
  const menu = document.getElementById("mobileMenu");
  menu.classList.toggle("d-none");
};

function closeMobileMenu() {
  document.getElementById("mobileMenu").classList.add("d-none");
}

// =============================================
// ACTIVE NAV ON SCROLL (SCROLL SPY)
// =============================================
const navLinks = document.querySelectorAll(".nav-link-custom[data-section]");
const sectionIds = [
  "hero-section",
  "about",
  "skills-section",
  "portfolio",
  "experience",
  "services",
  "contact",
];
const sectionNavMap = {
  "hero-section": "hero-section",
  about: "about",
  "skills-section": "skills-section",
  portfolio: "portfolio",
  experience: "experience",
  services: "services",
  contact: "contact",
};

function updateActiveNav() {
  const scrollY = window.scrollY;
  const winH = window.innerHeight;
  let current = "hero-section";

  sectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (scrollY >= el.getBoundingClientRect().top + scrollY - winH * 0.4)
      current = id;
  });

  const mapped = sectionNavMap[current] || current;
  navLinks.forEach((link) =>
    link.classList.toggle("active-nav", link.dataset.section === mapped),
  );
}

window.addEventListener("scroll", updateActiveNav, { passive: true });
updateActiveNav();

// =============================================
// SETTINGS SIDEBAR
// =============================================
document.getElementById("settings-toggle").onclick = () =>
  document.getElementById("settings-sidebar").classList.toggle("open");
document.getElementById("close-settings").onclick = () =>
  document.getElementById("settings-sidebar").classList.remove("open");

// =============================================
// FONTS
// =============================================
const fontMap = {
  tajawal: "'Tajawal', sans-serif",
  cairo: "'Cairo', sans-serif",
  alexandria: "'Alexandria', sans-serif",
};

function applyFont(font) {
  document.body.style.fontFamily = fontMap[font] || fontMap.tajawal;
  document
    .querySelectorAll(".font-option-btn")
    .forEach((b) => b.classList.toggle("active", b.dataset.font === font));
  localStorage.setItem("font", font);
}

document
  .querySelectorAll(".font-option-btn")
  .forEach((btn) => (btn.onclick = () => applyFont(btn.dataset.font)));

applyFont(localStorage.getItem("font") || "tajawal");

// =============================================
// RESET SETTINGS
// =============================================
document.getElementById("reset-settings").onclick = () => {
  applyTheme(0);
  applyFont("tajawal");
  setDark(true);
};

// =============================================
// CUSTOM SELECTS
// =============================================
function setupSelect(triggerId, optionsId) {
  const trigger = document.getElementById(triggerId);
  const options = document.getElementById(optionsId);
  if (!trigger || !options) return;

  trigger.onclick = (e) => {
    e.stopPropagation();
    options.classList.toggle("open");
    trigger.classList.toggle("open");
  };
  options.querySelectorAll(".custom-option").forEach((opt) => {
    opt.onclick = () => {
      trigger.querySelector(".select-text").textContent = opt.dataset.value;
      trigger.classList.add("selected");
      options.classList.remove("open");
      trigger.classList.remove("open");
    };
  });
}
setupSelect("project-type-trigger", "project-type-options");

document.addEventListener("click", () => {
  document
    .querySelectorAll(".custom-options-list")
    .forEach((o) => o.classList.remove("open"));
  document
    .querySelectorAll(".custom-select-trigger")
    .forEach((t) => t.classList.remove("open"));
});

// =============================================
// CONTACT FORM
// =============================================
document.getElementById("contact-form").onsubmit = (e) => {
  e.preventDefault();
  const btn = e.target.querySelector(".btn-submit");
  btn.innerHTML = '<i class="fa-solid fa-check me-2"></i> تم الإرسال بنجاح!';
  btn.style.background = "linear-gradient(to right,#10b981,#34d399)";
  setTimeout(() => {
    btn.innerHTML = '<i class="fa-solid fa-paper-plane me-2"></i> ابعت الرسالة';
    btn.style.background = "";
  }, 3000);
};

// =============================================
// SCROLL TO TOP
// =============================================
const scrollBtn = document.getElementById("scroll-to-top");
window.addEventListener(
  "scroll",
  () => scrollBtn.classList.toggle("visible", window.scrollY > 400),
  { passive: true },
);
scrollBtn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
