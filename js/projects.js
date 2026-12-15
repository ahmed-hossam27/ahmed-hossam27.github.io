// =============================================
// PROJECTS DATA
// Screenshots are optional: put the file at assets/projects/<slug>.webp and
// add the slug to `availableScreenshots` below. Missing files are never
// requested, so the console stays clean; the gradient placeholder shows instead.
// =============================================
const availableScreenshots = ["shop-mart", "pulse", "wanderlust", "adasa"];
const projects = [
  {
    slug: "shop-mart",
    title: "ShopMart",
    tag: "متجر إلكتروني",
    tagClass: "port-tag-primary",
    pitch:
      "متجر إلكتروني كامل بـ Next.js — من تسجيل الدخول للسلة والدفع وسجل الطلبات.",
    features: [
      "تسجيل دخول وحساب جديد واستعادة كلمة المرور بكود إيميل",
      "مسارات محمية وربط REST API مع إعادة محاولة عند أخطاء السيرفر",
      "منتجات وبراندات وأقسام مع بحث وفلاتر سعر/قسم/براند وعرض شبكي أو قائمة",
      "سلة بتحديث فوري للكميات وحد أقصى للمخزون وكوبونات خصم",
      "مفضلة وشيك أوت بعناوين محفوظة أو جديدة ودفع كاش أو أونلاين",
      "سجل طلبات وتعديل بروفايل مع SafeImage fallback",
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "REST API"],
    repo: "https://github.com/ahmed-hossam27/shop-mart",
    live: "https://shop-mart-sigma-indol.vercel.app/",
    image: "assets/projects/shop-mart.webp",
    featured: true,
  },
  {
    slug: "pulse",
    title: "Pulse",
    tag: "تطبيق React",
    tagClass: "port-tag-secondary",
    pitch:
      "تطبيق تواصل اجتماعي على Route Posts API — بوستات وتعليقات وصور بجلسة محفوظة.",
    features: [
      "تسجيل دخول بجلسة محفوظة بتوكن ومسارات محمية",
      "CRUD كامل للبوستات والتعليقات",
      "Infinite scroll لتحميل البوستات",
      "رفع صور مع ضغط عبر Canvas",
      "مشاركة البوست بمعاينة قبل النشر",
      "تخطيط RTL على نمط فيسبوك",
    ],
    tech: ["React", "Tailwind CSS", "React Router", "REST API"],
    repo: "https://github.com/ahmed-hossam27/social-app",
    live: "https://social-app-lac-tau.vercel.app/",
    image: "assets/projects/pulse.webp",
    featured: true,
  },
  {
    slug: "wanderlust",
    title: "Wanderlust",
    tag: "تطبيق ويب",
    tagClass: "port-tag-accent",
    pitch:
      "تطبيق تخطيط رحلات بيجمع العطلات والطقس والعملات والأماكن في مكان واحد.",
    features: [
      "عطلات رسمية وإجازات طويلة",
      "أحداث بفلاتر",
      "الطقس والعملات ومواعيد الشمس",
      '"خططي" لحفظ الخطط',
      "نسخة Vanilla JS سابقة بـ OOP وhistory.pushState",
    ],
    tech: ["React", "JavaScript", "REST APIs", "GitHub Pages"],
    repo: "https://github.com/ahmed-hossam27/Wanderlust",
    live: "https://ahmed-hossam27.github.io/Wanderlust",
    image: "assets/projects/wanderlust.webp",
    featured: false,
  },
  {
    slug: "adasa",
    title: "Adasa (عدسة)",
    tag: "مدونة",
    tagClass: "port-tag-primary",
    pitch:
      "مدونة تصوير متعددة الصفحات بـ React Router — بحث وفلترة وترقيم وعرض شبكي.",
    features: [
      "React Router متعدد الصفحات",
      "صفحة مدونة ببحث وفلترة وترقيم",
      "تبديل عرض شبكي أو قائمة",
      "صفحة تفاصيل البوست",
      "مكونات Tailwind قابلة لإعادة الاستخدام وصفحة 404 مخصصة",
    ],
    tech: ["React", "React Router", "Tailwind CSS"],
    repo: "https://github.com/ahmed-hossam27/adasa_1",
    live: "https://adasa-1.vercel.app/",
    image: "assets/projects/adasa.webp",
    featured: false,
  },
];

// =============================================
// RENDER PROJECT CARDS
// =============================================
const techIcons = {
  React: { icon: "fa-brands fa-react", color: "#61dafb" },
  "Next.js": { letter: "N" },
  "Tailwind CSS": { icon: "fa-solid fa-wind", color: "#06b6d4" },
  "REST API": { icon: "fa-solid fa-plug", color: "#10b981" },
  "REST APIs": { icon: "fa-solid fa-plug", color: "#10b981" },
  "React Router": { icon: "fa-solid fa-route", color: "#f44250" },
  JavaScript: { icon: "fa-brands fa-js", color: "#eab308" },
  "GitHub Pages": { icon: "fa-brands fa-github" },
};

const renderTechChip = (name) => {
  const meta = techIcons[name] || { icon: "fa-solid fa-code" };
  const glyph = meta.letter
    ? `<span class="tech-letter" aria-hidden="true">${meta.letter}</span>`
    : `<i class="${meta.icon}"${
        meta.color ? ` style="color: ${meta.color}"` : ""
      } aria-hidden="true"></i>`;
  return `<span class="tech-tag">${glyph}<span>${name}</span></span>`;
};

const buildProjectCard = (p) => `
  <div class="${p.featured ? "col-12" : "col-md-6"}">
    <article class="case-card ${p.featured ? "case-card-featured" : ""} h-100">
      <div class="case-media">
        <div class="project-shot project-shot-${p.slug} case-fallback">
          <span class="project-shot-name">${p.title}</span>
        </div>
      </div>
      <div class="case-body">
        <div class="d-flex justify-content-between align-items-center mb-2">
          <span class="port-tag ${p.tagClass}">${p.tag}</span>
          <span class="case-index">0${projects.indexOf(p) + 1}</span>
        </div>
        <h3 class="case-title">${p.title}</h3>
        <p class="case-pitch">${p.pitch}</p>
        <h4 class="case-subtitle">اللي بنيته</h4>
        <ul class="case-features">
          ${p.features
            .map(
              (f) =>
                `<li><i class="fa-solid fa-check" aria-hidden="true"></i><span>${f}</span></li>`,
            )
            .join("")}
        </ul>
        <div class="case-tech">
          ${p.tech.map(renderTechChip).join("")}
        </div>
        <div class="case-actions">
          <a
            href="${p.live}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-primary-custom btn-sm-project"
          >
            <i class="fa-solid fa-arrow-up-right-from-square"></i>
            <span>Live Demo</span>
          </a>
          <a
            href="${p.repo}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-outline-custom btn-sm-project"
          >
            <i class="fa-brands fa-github"></i>
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </article>
  </div>`;

const projectsGrid = document.getElementById("projects-grid");
if (projectsGrid) {
  projectsGrid.innerHTML = projects.map(buildProjectCard).join("");

  // Screenshot is mounted only for slugs listed in `availableScreenshots`.
  projectsGrid.querySelectorAll("article.case-card").forEach((card, i) => {
    const project = projects[i];
    const media = card.querySelector(".case-media");
    if (!project || !media || !availableScreenshots.includes(project.slug))
      return;

    const img = document.createElement("img");
    img.className = "case-shot";
    img.src = project.image;
    img.alt = `${project.title} — لقطة من الموقع`;
    img.width = 1440;
    img.height = 900;
    img.decoding = "async";
    img.addEventListener("load", () => img.classList.add("is-loaded"));
    img.addEventListener("error", () => img.remove());
    media.appendChild(img);
  });
}

// =============================================
// GITHUB REPO COUNT (graceful fallback)
// =============================================
const ghRepoCount = document.getElementById("gh-repo-count");
if (ghRepoCount) {
  const ghMeta = ghRepoCount.parentElement;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);

  fetch("https://api.github.com/users/ahmed-hossam27", {
    signal: controller.signal,
    headers: { Accept: "application/vnd.github+json" },
  })
    .then((res) => (res.ok ? res.json() : Promise.reject(new Error("github"))))
    .then((data) => {
      if (typeof data.public_repos === "number" && data.public_repos >= 0) {
        ghRepoCount.textContent = data.public_repos;
      }
    })
    .catch(() => {
      // Never break the page: fall back to a neutral line.
      if (ghMeta) ghMeta.textContent = "مشاريع مفتوحة المصدر على GitHub";
    })
    .finally(() => clearTimeout(timer));
}
