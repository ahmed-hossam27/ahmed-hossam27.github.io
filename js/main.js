// Optional: paste a Formspree endpoint here (e.g. "https://formspree.io/f/xxxxxxx")
// to receive form submissions without opening the visitor's email app.
// Leave empty to use the default mailto / WhatsApp flow.
const FORM_ENDPOINT = "";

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
  const toggle = document.getElementById("mobileMenuToggle");
  menu.classList.toggle("d-none");
  toggle.setAttribute(
    "aria-expanded",
    String(!menu.classList.contains("d-none")),
  );
};

function closeMobileMenu() {
  document.getElementById("mobileMenu").classList.add("d-none");
  document
    .getElementById("mobileMenuToggle")
    .setAttribute("aria-expanded", "false");
}

document
  .querySelectorAll("#mobileMenu a")
  .forEach((link) => link.addEventListener("click", closeMobileMenu));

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
  navLinks.forEach((link) => {
    const isActive = link.dataset.section === mapped;
    link.classList.toggle("active-nav", isActive);
    if (isActive) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", updateActiveNav, { passive: true });
updateActiveNav();

// =============================================
// SWITCHER FONTS (lazy-loaded on demand)
// =============================================
let switcherFontsLoaded = false;
function loadSwitcherFonts() {
  if (switcherFontsLoaded) return;
  switcherFontsLoaded = true;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href =
    "https://fonts.googleapis.com/css2?family=Alexandria:wght@100..900&family=Cairo:wght@200..1000&display=swap";
  document.head.appendChild(link);
}

// =============================================
// SETTINGS SIDEBAR
// =============================================
const settingsSidebar = document.getElementById("settings-sidebar");
const settingsToggleBtn = document.getElementById("settings-toggle");
settingsToggleBtn.addEventListener("click", () => {
  loadSwitcherFonts();
  const open = settingsSidebar.classList.toggle("open");
  settingsToggleBtn.setAttribute("aria-expanded", String(open));
});
document.getElementById("close-settings").addEventListener("click", () => {
  settingsSidebar.classList.remove("open");
  settingsToggleBtn.setAttribute("aria-expanded", "false");
});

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

document.querySelectorAll(".font-option-btn").forEach((btn) =>
  btn.addEventListener("click", () => {
    if (btn.dataset.font !== "tajawal") loadSwitcherFonts();
    applyFont(btn.dataset.font);
  }),
);

const initialFont = localStorage.getItem("font") || "tajawal";
if (initialFont !== "tajawal") loadSwitcherFonts();
applyFont(initialFont);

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

  const hidden = trigger.parentElement.querySelector('input[type="hidden"]');
  const optionEls = [...options.querySelectorAll(".custom-option")];
  let activeIndex = -1;

  optionEls.forEach((opt) => {
    opt.tabIndex = -1;
    opt.setAttribute("aria-selected", "false");
  });

  const close = (returnFocus) => {
    options.classList.remove("open");
    trigger.classList.remove("open");
    trigger.setAttribute("aria-expanded", "false");
    if (returnFocus) trigger.focus({ preventScroll: true });
  };
  const open = () => {
    options.classList.add("open");
    trigger.classList.add("open");
    trigger.setAttribute("aria-expanded", "true");
  };
  const focusOption = (index) => {
    if (!optionEls.length) return;
    activeIndex = (index + optionEls.length) % optionEls.length;
    optionEls[activeIndex].focus({ preventScroll: true });
  };
  const openWithFocus = () => {
    open();
    const selected = optionEls.findIndex(
      (o) => o.getAttribute("aria-selected") === "true",
    );
    focusOption(selected < 0 ? 0 : selected);
  };
  const selectOption = (opt) => {
    trigger.querySelector(".select-text").textContent = opt.dataset.value;
    trigger.classList.add("selected");
    if (hidden) hidden.value = opt.dataset.value;
    optionEls.forEach((o) =>
      o.setAttribute("aria-selected", o === opt ? "true" : "false"),
    );
    close(true);
    trigger.dispatchEvent(new CustomEvent("change", { bubbles: true }));
  };

  trigger.onclick = (e) => {
    e.stopPropagation();
    if (options.classList.contains("open")) close(false);
    else open();
  };
  trigger.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
      e.preventDefault();
      openWithFocus();
    }
    if (e.key === "Escape") close(false);
  });

  options.addEventListener("keydown", (e) => {
    if (!options.classList.contains("open")) return;
    const index = optionEls.indexOf(document.activeElement);

    if (e.key === "ArrowDown") {
      e.preventDefault();
      focusOption(index + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      focusOption(index - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      focusOption(0);
    } else if (e.key === "End") {
      e.preventDefault();
      focusOption(optionEls.length - 1);
    } else if ((e.key === "Enter" || e.key === " ") && index >= 0) {
      e.preventDefault();
      selectOption(optionEls[index]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close(true);
    }
  });

  optionEls.forEach((opt) => {
    opt.onclick = (e) => {
      e.stopPropagation();
      selectOption(opt);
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
    .forEach((t) => {
      t.classList.remove("open");
      t.setAttribute("aria-expanded", "false");
    });
});

// =============================================
// CONTACT FORM
// mailto + WhatsApp by default, optional Formspree via FORM_ENDPOINT.
// =============================================
const CONTACT_EMAIL = "medoo2012276@gmail.com";
const CONTACT_WHATSAPP = "201204116650";

const contactForm = document.getElementById("contact-form");
if (contactForm) {
  const fields = {
    name: document.getElementById("contact-name"),
    email: document.getElementById("contact-email"),
    phone: document.getElementById("contact-phone"),
    message: document.getElementById("contact-message"),
  };
  const projectTrigger = document.getElementById("project-type-trigger");
  const projectHidden = document.getElementById("contact-project-type");
  const submitBtn = contactForm.querySelector(".btn-submit");
  const whatsappBtn = document.getElementById("contact-whatsapp");
  const statusBox = document.getElementById("contact-status");
  const formHint = document.getElementById("contact-form-hint");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phonePattern = /^\+?[\d\s()-]{7,20}$/;

  if (FORM_ENDPOINT && formHint) {
    formHint.textContent =
      "اكتب تفاصيلك وأنا هرد عليك على الإيميل في أقرب وقت — أو كلمني على واتساب.";
  }

  const setFieldError = (key, message) => {
    const input = fields[key];
    const error = document.getElementById(`contact-${key}-error`);
    if (input) input.setAttribute("aria-invalid", message ? "true" : "false");
    if (error) {
      error.textContent = message || "";
      error.hidden = !message;
    }
  };

  const setProjectError = (message) => {
    const error = document.getElementById("contact-projectType-error");
    if (projectTrigger)
      projectTrigger.setAttribute("aria-invalid", message ? "true" : "false");
    if (error) {
      error.textContent = message || "";
      error.hidden = !message;
    }
  };

  const hideStatus = () => {
    statusBox.hidden = true;
    statusBox.textContent = "";
    statusBox.className = "form-status";
  };

  const showStatus = (type, html) => {
    statusBox.className = `form-status form-status-${type}`;
    statusBox.innerHTML = html;
    statusBox.hidden = false;
  };

  const validate = () => {
    const errors = {};
    const name = fields.name.value.trim();
    const email = fields.email.value.trim();
    const phone = fields.phone.value.trim();
    const message = fields.message.value.trim();

    if (!name) errors.name = "اكتب اسمك من فضلك.";
    else if (name.length < 2) errors.name = "الاسم قصير أوي.";

    if (!email) errors.email = "اكتب بريدك الإلكتروني.";
    else if (!emailPattern.test(email))
      errors.email = "صيغة البريد مش صح — مثال: name@email.com";

    if (phone && !phonePattern.test(phone))
      errors.phone = "رقم الهاتف مش صح — أرقام ومسافات بس.";

    if (!projectHidden.value)
      errors.projectType = "اختار نوع المشروع من القائمة.";

    if (!message) errors.message = "اكتب تفاصيل المشروع.";
    else if (message.length < 10)
      errors.message = "اكتب تفاصيل أكتر شوية (10 حروف على الأقل).";

    setFieldError("name", errors.name);
    setFieldError("email", errors.email);
    setFieldError("phone", errors.phone);
    setProjectError(errors.projectType);
    setFieldError("message", errors.message);

    if (Object.keys(errors).length) {
      const firstKey = Object.keys(errors)[0];
      const target =
        firstKey === "projectType" ? projectTrigger : fields[firstKey];
      if (target) target.focus();
      return null;
    }

    return {
      name,
      email,
      phone,
      projectType: projectHidden.value,
      message,
    };
  };

  const buildMessage = (data) => {
    const lines = [`الاسم: ${data.name}`, `الإيميل: ${data.email}`];
    if (data.phone) lines.push(`الهاتف: ${data.phone}`);
    if (data.projectType) lines.push(`نوع المشروع: ${data.projectType}`);
    if (data.message) {
      lines.push("", data.message);
    }
    return lines.join("\n");
  };

  const whatsappLink = (text) =>
    `https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(text)}`;

  const buildMailto = (data, body) => {
    const subject =
      `رسالة من ${data.name}` +
      (data.projectType ? ` — ${data.projectType}` : "");
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  const resetProjectSelect = () => {
    if (!projectTrigger) return;
    projectTrigger.querySelector(".select-text").textContent =
      "اختر نوع المشروع";
    projectTrigger.classList.remove("selected");
    projectTrigger.setAttribute("aria-expanded", "false");
    projectTrigger.setAttribute("aria-invalid", "false");
    if (projectHidden) projectHidden.value = "";
    document
      .querySelectorAll("#project-type-options .custom-option")
      .forEach((o) => o.setAttribute("aria-selected", "false"));
  };

  // Clear an error as soon as the visitor fixes the field.
  Object.entries(fields).forEach(([key, input]) => {
    if (!input) return;
    input.addEventListener("input", () => {
      setFieldError(key, "");
      hideStatus();
    });
  });
  if (projectTrigger) {
    projectTrigger.addEventListener("change", () => {
      setProjectError("");
      hideStatus();
    });
  }

  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    hideStatus();

    const data = validate();
    if (!data) {
      showStatus("error", "راجع الحقول المعلّمة بالأحمر وجرب تاني.");
      return;
    }

    const body = buildMessage(data);
    const mailto = buildMailto(data, body);

    if (!FORM_ENDPOINT) {
      window.location.href = mailto;
      showStatus(
        "success",
        `فتحنا برنامج البريد على جهازك بالرسالة جاهزة. لو ما فتحش، <a href="${mailto}">اضغط هنا</a> أو <a href="${whatsappLink(
          body,
        )}" target="_blank" rel="noopener noreferrer">ابعت نفس التفاصيل على واتساب</a>.`,
      );
      return;
    }

    const originalMarkup = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML =
      '<i class="fa-solid fa-spinner fa-spin me-2"></i> جاري الإرسال...';

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("send failed");

      contactForm.reset();
      resetProjectSelect();
      setFieldError("name", "");
      setFieldError("email", "");
      setFieldError("phone", "");
      setFieldError("message", "");
      showStatus(
        "success",
        "وصلت رسالتك ✅ هرد عليك على الإيميل أو واتساب في أقرب وقت.",
      );
    } catch {
      showStatus(
        "error",
        `ما قدرناش نبعتها من الموقع. <a href="${mailto}">ابعت نفس الرسالة على الإيميل</a> أو <a href="${whatsappLink(
          body,
        )}" target="_blank" rel="noopener noreferrer">على واتساب</a>.`,
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalMarkup;
    }
  });

  if (whatsappBtn) {
    whatsappBtn.addEventListener("click", () => {
      const raw = {
        name: fields.name.value.trim(),
        email: fields.email.value.trim(),
        phone: fields.phone.value.trim(),
        projectType: projectHidden.value,
        message: fields.message.value.trim(),
      };
      const hasDetails =
        raw.name || raw.email || raw.message || raw.projectType || raw.phone;
      const text = hasDetails
        ? buildMessage(raw)
        : "السلام عليكم أحمد، عايز أتكلم معاك بخصوص مشروع أو فرصة شغل.";
      window.open(
        whatsappLink(text),
        "_blank",
        "noopener,noreferrer",
      );
    });
  }
}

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

// =============================================
// NAVBAR STATE
// =============================================
const header = document.getElementById("header");
const updateHeaderState = () =>
  header.classList.toggle("scrolled", window.scrollY > 8);
window.addEventListener("scroll", updateHeaderState, { passive: true });
updateHeaderState();

// =============================================
// SCROLL REVEAL
// =============================================
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if (!reduceMotion && "IntersectionObserver" in window) {
  const revealSelectors = [
    ".section-head",
    ".terminal-card",
    ".stat-card",
    ".skill-card",
    ".case-card",
    ".timeline-item",
    ".cert-card",
    ".service-card",
    ".contact-card",
    ".contact-form-box",
    ".github-strip",
  ];
  const revealTargets = [
    ...new Set(document.querySelectorAll(revealSelectors.join(","))),
  ];
  const delayCounters = new WeakMap();

  revealTargets.forEach((el) => {
    const seen = delayCounters.get(el.parentElement) || 0;
    delayCounters.set(el.parentElement, seen + 1);
    el.classList.add("reveal");
    el.style.setProperty("--reveal-delay", `${Math.min(seen, 4) * 70}ms`);
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
  );

  revealTargets.forEach((el) => revealObserver.observe(el));

  // Jumping straight to an anchor should never leave content invisible.
  const revealWithin = (hash) => {
    if (!hash) return;
    const target = document.querySelector(hash);
    if (!target) return;
    target
      .querySelectorAll(".reveal")
      .forEach((el) => el.classList.add("is-visible"));
  };
  revealWithin(window.location.hash);
  window.addEventListener("hashchange", () =>
    revealWithin(window.location.hash),
  );
  window.addEventListener("beforeprint", () =>
    revealTargets.forEach((el) => el.classList.add("is-visible")),
  );
}
