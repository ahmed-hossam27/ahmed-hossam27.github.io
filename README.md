# Ahmed Hossam — Frontend Portfolio (React.js)

Personal portfolio for **Ahmed Hossam**, a junior frontend developer (React.js).
A single-page, Arabic RTL portfolio built with plain HTML, CSS, Bootstrap 5 RTL and vanilla JavaScript — no build step, no framework, no bundler.

> **Live site:** replace with your deployed URL (see [TODO](#todo)).

## Features

- Arabic RTL layout with Egyptian-dialect copy.
- Dark mode by default with a light theme toggle, plus accent-color and font (Tajawal / Cairo / Alexandria) customization saved in `localStorage`.
- Sections: Hero, About, Skills, Projects, Journey (diploma, certificate, education), Services, Contact, Footer.
- Project case-study cards rendered from a small data module (`js/projects.js`) with live demo links, GitHub repo links and tech chips with icons.
- GitHub public-repo count fetched from the GitHub API.
- Certificate modal (Bootstrap) and real contact options: email (`mailto:`), WhatsApp, and an optional form endpoint.
- Smooth scroll-spy navigation, sticky blurred navbar, mobile menu with ARIA state, and scroll-reveal animations via `IntersectionObserver` with full `prefers-reduced-motion` support.
- SEO/social: Arabic title and description, canonical placeholder, Open Graph + Twitter card using the cropped hero photo, JSON-LD `Person` schema, and SVG favicon.
- Accessibility: semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), skip link, visible `:focus-visible` styles, alt text on all images, Arabic `aria-label` attributes.
- Performance: hand-written CSS/JS, deferred scripts, lazy-loaded images, fonts loaded on demand.

## Tech stack

- HTML5 + CSS3 (custom properties, logical properties, grid/flex)
- Bootstrap 5.3 RTL (CDN)
- Font Awesome 6 (CDN)
- Google Fonts: Tajawal (loaded initially), Cairo + Alexandria (lazy-loaded when needed)
- Vanilla JavaScript (ES6+, `const`/`let`, arrow functions)

## Folder structure

```text
portfolio/
├── index.html                  # Single page markup + SEO meta + JSON-LD
├── css/
│   └── style.css               # Theme variables, layout, components, responsive + reveal/print/reduced-motion rules
├── js/
│   ├── projects.js             # Project data, case-study card rendering, tech icons, GitHub stats
│   └── main.js                 # Theme/font settings, mobile menu, scroll-spy, reveal observer, certificate modal, contact form
├── assets/
│   ├── ahmed-600.webp          # Cropped profile photo (1x)
│   ├── ahmed-1200.webp         # Cropped profile photo (2x + OG image)
│   ├── route-certificate.webp  # Route Academy certificate
│   ├── Ahmed-Hossam-CV.pdf     # Downloadable CV
│   └── favicon.svg             # Site favicon
├── sources/                    # (git-ignored) original uncropped photo/certificate — never referenced by the page
├── .gitignore
├── BRIEF.md                    # Project brief / roadmap
└── README.md
```

## How to run locally

No install or build step is required.

1. Clone or download the repo.
2. Open the folder in VS Code and run it with **Live Server** (right-click `index.html` → *Open with Live Server*), **or** serve it with any static server:

   ```bash
   npx serve .
   # or
   python -m http.server 5500
   ```

3. Open `http://localhost:5500/` (or the Live Server URL).

> Opening `index.html` directly via `file://` mostly works, but a local server is recommended so fetch requests (GitHub stats) and external assets behave correctly.

## Deploy to GitHub Pages

1. Push the repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`, then **Save**.
5. Wait a minute — the site will be live at `https://<username>.github.io/<repo>/`.
6. Update the canonical/Open Graph URLs in `index.html` with the final domain.

No `npm run build` is needed because the site is fully static.

## Adding project screenshots

Screenshots currently show a styled gradient placeholder. To show a real screenshot:

1. Save the image as **WebP** at `assets/projects/<slug>.webp`, where `<slug>` is one of the project slugs in `js/projects.js`: `shop-mart`, `pulse`, `wanderlust`, `adasa`.
2. Add that slug to the `availableScreenshots` array at the top of `js/projects.js`, for example:

   ```js
   const availableScreenshots = ["shop-mart", "pulse"];
   ```

3. Reload the page. Cards in the list will render `assets/projects/<slug>.webp`; the rest keep their placeholder.

Keep screenshots reasonably sized (around 1200–1600 px wide, compressed WebP) so the site stays lightweight.

## TODO

- [ ] Replace the placeholder domain `https://your-portfolio-domain.com/` in `index.html` (canonical, `og:url`, `og:image`, `twitter:image`, JSON-LD `url`/`image`) with the real deployed URL.
- [ ] Add real project screenshots (`assets/projects/<slug>.webp`) and register their slugs in `availableScreenshots` in `js/projects.js`.
- [ ] Optional: set a Formspree (or similar) endpoint in the contact form to receive messages without opening a mail client.
- [ ] Optional: add an EN/AR language toggle (currently Arabic-only RTL by design).
- [ ] Optional: integrate the CV download and certificate as editable sources if they change.
