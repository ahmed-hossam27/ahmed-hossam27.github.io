# Ahmed Hossam — Portfolio

The personal portfolio of Ahmed Hossam, a frontend developer from Cairo, Egypt. It is a single-page React app with a dark, minimal developer-focused design, built with Vite, React 18, and Tailwind CSS.

Live site: https://ahmed-hossam27.github.io/

## Design

The site uses a dark palette (`#07070a` background, layered surfaces, hairline borders) with an emerald, cyan and violet accent trio, Inter display type and JetBrains Mono labels. The hero pairs a live canvas network background with mesh-gradient glows, a status pill, gradient/outline headline and framed portrait, followed by a scrolling tech marquee and a gradient proof strip. A floating glass Dock replaces the navbar, highlights the active section and magnifies icons near the pointer on desktop. Projects stack as sticky cards with 3D browser mockups and open a case-study drawer, while the remaining sections use bento grids with `SpotlightCard` glows, a gradient timeline, a mesh-lit contact block and real brand-colored icons. All motion is CSS-based (plus one canvas) and respects `prefers-reduced-motion`.

**Keyboard shortcut:** `Ctrl+K` / `Cmd+K` (or the Dock's Search button) opens the command palette. Use arrow keys to navigate, `Enter` to run an item, `Shift+Enter` to open a project's live demo, and `Esc` to close.

## Stack

- **Vite** — dev server and production build
- **React 18** — function components and hooks, JavaScript (JSX)
- **Tailwind CSS v4** — via the official `@tailwindcss/vite` plugin
- **IntersectionObserver + CSS transitions** — subtle scroll reveals that respect `prefers-reduced-motion` (no animation library)
- **lucide-react** — icons
- **Fonts** — Inter (text and headings) and JetBrains Mono (labels, tags, dates) from Google Fonts

## Scripts

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm install`     | Install dependencies                          |
| `npm run dev`     | Start the local dev server with hot reload     |
| `npm run build`   | Create the production build in `dist/`        |
| `npm run preview` | Preview the production build locally          |

Run `npm run dev` and open the URL printed in the terminal (usually http://localhost:5173).

## Structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages deployment
├── index.html                     # HTML shell, fonts, SEO meta, JSON-LD
├── public/                        # Static files copied as-is to dist/
│   ├── Ahmed-Hossam-CV.pdf
│   ├── ahmed-600.webp / ahmed-1200.webp
│   ├── route-certificate.webp
│   ├── bootcamp-certificate.jpg
│   ├── favicon.svg
│   ├── robots.txt
│   └── projects/                  # Project screenshots (16:10 WebP)
├── src/
│   ├── App.jsx                    # Page shell and section order
│   ├── main.jsx                   # React entry point
│   ├── index.css                  # Tailwind import, theme tokens, base styles
│   ├── components/                # Navbar, Hero, About, Skills, Projects, Journey,
│   │                              # Services, Contact, Footer, lightbox, etc.
│   └── data/
│       ├── profile.js             # Bio, contact details, skills, services, meta
│       ├── projects.js            # Project cards and links
│       └── certificates.js        # Certificates, topics and education entry
└── vite.config.js
```

All visible content lives in `src/data/*.js` and is rendered by the components in `src/components/`.

## Contact form

The form works without a backend:

- **Default:** submitting opens the visitor's email app with the message pre-filled, and shows a note with a pre-filled WhatsApp fallback. Nothing claims to be sent.
- **With an endpoint:** set `VITE_FORM_ENDPOINT` in `.env.local` (or as a repository variable/secret for builds) to a URL that accepts a JSON `POST` with `{ name, email, subject, message }`. The form then sends with `fetch`, shows success only on a successful response, and shows an error state with direct email and WhatsApp fallbacks on failure.

```bash
# .env.local
VITE_FORM_ENDPOINT=https://your-form-endpoint.example
```

`.env*` files are git-ignored.

## Adding a project

1. Add a 16:10 screenshot to `public/projects/<slug>.webp` (recommended 1440×900).
2. Add an entry to `src/data/projects.js`:

```js
{
  slug: 'my-project',
  title: 'My Project',
  featured: false, // true renders a large alternating row
  pitch: 'One-line summary of what it does.',
  features: ['Feature or detail worth noting.', 'Another one.'],
  tech: ['React', 'Tailwind CSS'],
  image: '/projects/my-project.webp',
  width: 1440,
  height: 900,
  alt: 'Descriptive alt text for the screenshot',
  live: 'https://example.vercel.app/',
  repo: 'https://github.com/ahmed-hossam27/my-project',
}
```

The Projects section picks up featured entries first and renders them as large rows, with the rest in a two-column grid.

## Deployment

The site deploys to GitHub Pages through GitHub Actions:

1. Merge the `react-rebuild` branch into `main` and push `main`.
2. In the repository on GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml`, builds with Node 20, and publishes `dist/` using the official Pages actions (`configure-pages`, `upload-pages-artifact`, `deploy-pages`). The workflow can also be started manually from the Actions tab.

`vite.config.js` sets `base: '/'` because the site is served from the root of the `ahmed-hossam27.github.io` user site. If you host it under a repository subpath instead, change `base` to `/<repo-name>/`.

## TODOs

- Set `VITE_FORM_ENDPOINT` if you want server-side form delivery instead of the `mailto:` fallback.
- Review the case-study wording in `src/data/projects.js` (marked with `TODO(ahmed)`).
- `public/bootcamp-certificate.jpg` is a JPEG kept under a `.jpg` name (the original was supplied as `.webp.jpeg`). Convert it to a real WebP and update the path in `src/data/certificates.js` if you want a smaller asset.
- Replace the copied portrait and project screenshots if newer ones become available.
