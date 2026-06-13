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
  "testimonials",
  "statistics-section",
  "contact",
];
const sectionNavMap = {
  "hero-section": "hero-section",
  about: "about",
  "skills-section": "about",
  portfolio: "portfolio",
  experience: "experience",
  testimonials: "testimonials",
  "statistics-section": "testimonials",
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
// PORTFOLIO FILTER (TABS) — Pure JS, No Bootstrap Tabs
// =============================================
document.getElementById("portfolio-filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  document
    .querySelectorAll(".filter-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");

  const filter = btn.dataset.filter;
  document.querySelectorAll(".portfolio-item").forEach((item) => {
    item.style.display =
      filter === "all" || item.dataset.category === filter ? "" : "none";
  });
});

// =============================================
// TESTIMONIALS CAROUSEL — Pure JS (Manual only, no auto-play)
// =============================================
const testimonials = [
  {
    name: "أحمد السعيد",
    role: "مدير شركة التقنية الحديثة",
    img: "photo/avatar-1-DvihTPKl.jpg",
    border: "var(--accent)",
    text: '"شغل أحمد معانا كان حاجة تانية خالص. قدم حلول مبتكرة لكل المشاكل اللي واجهتنا. الموقع اللي عمله عدى كل توقعاتنا في التصميم والأداء."',
  },
  {
    name: "سيف أسامة",
    role: "ميديا باير",
    img: "photo/avatar-2-CwUcGkzI.jpg",
    border: "var(--primary)",
    text: '"المتجر بتاعنا بقى محترف ومريح جداً في الاستخدام. مبيعاتنا زادت 60% في أول شهر. شكراً يا أحمد على المجهود الجبار!"',
  },
  {
    name: "خالد صلاح",
    role: "مدير تطوير الأعمال",
    img: "photo/avatar-3-MKRsHcFc.jpg",
    border: "var(--secondary)",
    text: '"شغل محترفين بجد ومواعيد مظبوطة. التطبيق اللي عمله لنا شغال زي الفل على كل الأجهزة. بننصح بيه جداً لأي مشروع."',
  },
  {
    name: "أحمد الرفاعي",
    role: "جرافيك ديزاينر",
    img: "photo/avatar-4-EAD2OaMD.avif",
    border: "var(--accent)",
    text: '"تجربة ممتازة من الأول للآخر. أحمد سمع طلباتنا كويس وقدم أفكار برة الصندوق. الموقع الجديد عجب العملاء جداً."',
  },
  {
    name: "عمر عادل",
    role: "مؤسس شركة ناشئة",
    img: "photo/avatar-5-CDQD_dyw.jpg",
    border: "var(--primary)",
    text: '"أحمد ساعدنا نحول الفكرة لواقع. الـ MVP اللي عمله كان ممتاز عشان نجذب مستثمرين. شطارة تقنية وإبداع ملوش حل."',
  },
  {
    name: "كريم ياسر",
    role: "دكتور صيدلي",
    img: "photo/avatar-6-CMLrVfwj.avif",
    border: "var(--secondary)",
    text: '"الشغل مع أحمد كان مريح ومنظم جداً. دايماً بيبعت تحديثات وبيرد بسرعة على أي تعديل. النتيجة النهائية أحسن من اللي كنا متخيلينه."',
  },
];

let carouselIndex = 0;

function perPage() {
  return window.innerWidth >= 992 ? 3 : window.innerWidth >= 576 ? 2 : 1;
}

function buildCarousel() {
  const pp = perPage();
  const total = Math.ceil(testimonials.length / pp);
  const idx = ((carouselIndex % total) + total) % total;
  const start = idx * pp;
  const slice = testimonials.slice(start, start + pp);

  // Build cards row
  const viewport = document.getElementById("testimonials-viewport");
  const row = document.createElement("div");
  row.className = "row g-4";

  slice.forEach((t) => {
    const col = document.createElement("div");
    col.className = `col-12 col-sm-6 col-lg-${12 / pp}`;
    col.innerHTML = `
      <div class="testimonial-card" style="border-color:${t.border}33">
        <div class="d-flex align-items-center gap-3 mb-4">
          <img src="${t.img}" alt="${t.name}" class="testimonial-avatar"
               style="border:2px solid ${t.border}"
               onerror="this.src='';this.style.background='linear-gradient(135deg,var(--primary),var(--secondary))';this.style.display='flex'">
          <div>
            <h4 class="fw-bold mb-0" style="font-size:1.1rem">${t.name}</h4>
            <p class="mb-0 small" style="color:#94a3b8">${t.role}</p>
          </div>
        </div>
        <div class="d-flex gap-1 mb-3">
          ${'<i class="fa-solid fa-star" style="color:#facc15;font-size:0.9rem"></i>'.repeat(5)}
        </div>
        <p style="color:#64748b;line-height:1.8;font-size:1rem;flex-grow:1">${t.text}</p>
      </div>`;
    row.appendChild(col);
  });

  // Fade transition
  viewport.style.opacity = "0";
  setTimeout(() => {
    viewport.innerHTML = "";
    viewport.appendChild(row);
    viewport.style.opacity = "1";
    viewport.style.transition = "opacity 0.4s ease";
  }, 200);

  // Dots
  const dotsEl = document.getElementById("carousel-dots");
  dotsEl.innerHTML = "";
  for (let i = 0; i < total; i++) {
    const d = document.createElement("button");
    d.className = "carousel-dot" + (i === idx ? " active" : "");
    d.onclick = () => {
      carouselIndex = i;
      buildCarousel();
    };
    dotsEl.appendChild(d);
  }
}

// التحكم اليدوي فقط - بدون Auto-play
document.getElementById("prev-testimonial").onclick = () => {
  carouselIndex++;
  buildCarousel();
};
document.getElementById("next-testimonial").onclick = () => {
  carouselIndex--;
  buildCarousel();
};

window.addEventListener("resize", buildCarousel);
buildCarousel();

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
setupSelect("budget-trigger", "budget-options");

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
