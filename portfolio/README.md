# Fintech Developer Portfolio — COMP40053 Assignment 3

A client-side Progressive Web App portfolio built with **pure HTML and CSS only**.
No frameworks, no build tools, no external libraries.

## Project Structure

```
portfolio/
├── index.html              # Home / About Me page
├── qualifications.html     # Education table
├── skills.html             # Skills landing + links to CSS demos
├── css1.html               # CSS demo — identical HTML to css2.html
├── css2.html               # CSS demo — identical HTML to css1.html
├── manifest.json           # PWA manifest
├── sw.js                   # Service worker (offline cache)
├── css/
│   ├── style.css           # Main site stylesheet (used by index, qualifications, skills)
│   ├── theme-light.css     # Stylesheet for css1.html
│   └── theme-dark.css      # Stylesheet for css2.html
├── img/                    # All illustrations (SVG, custom-made)
│   ├── hero-small.svg / hero-medium.svg / hero-large.svg   # Responsive hero
│   ├── about-background.svg / about-interests.svg / about-goals.svg
│   ├── demo-light.svg / demo-dark.svg
│   └── dashboard-hero.svg / dashboard-chart.svg
└── icons/
    ├── icon-192.png        # PWA icon
    └── icon-512.png        # PWA icon
```

## How the Specification is Met

| Requirement                                          | Where it's implemented                                                   |
| ---------------------------------------------------- | ------------------------------------------------------------------------ |
| 5 HTML pages                                         | `index.html`, `qualifications.html`, `skills.html`, `css1.html`, `css2.html` |
| Semantic tags                                        | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<table>` with `<thead>/<tbody>/<tfoot>` |
| Navigation on every page                             | Identical `<nav class="site-nav">` block                                 |
| Header and footer on every page                      | `.site-header` + `.site-footer`                                          |
| Contact details + image credits                      | `.site-footer` on all pages                                              |
| Main responsive image                                | `<picture>` element on home page with 3 `<source>` sizes                 |
| 3 sub-sections with image + ≥2 paragraphs + headings | `#about` section cards on home page                                      |
| Bullet list + numbered list                          | `.bullet-list` and `.number-list` on home page                           |
| HTML comments for developers                         | Every page (see top of `<body>`)                                         |
| Table with headings, ≥3 cols, ≥3 rows, footer        | `qualifications.html`                                                    |
| Skills page describes CSS + 3 example sections       | `skills.html`                                                            |
| PWA: HTTPS, service worker, manifest, offline        | `sw.js`, `manifest.json`                                                 |
| Mobile-first responsive                              | All CSS uses `min-width` media queries                                   |
| Responsive images                                    | `<picture>` + `srcset` on hero                                           |
| No inline styles                                     | All styling via `<link rel="stylesheet">`                                |
| Works on modern browsers                             | Uses only baseline CSS features                                          |
| Different columns mobile vs desktop                  | `.card-grid` grid-template-columns shifts at 600px / 900px               |
| Responsive tables                                    | `.table-wrapper` with `overflow-x: auto`                                 |
| Animations (entry, stop appropriately)               | `slideInUp`, `brandPulse`, `t1FadeIn`, `t2SlideInLeft`, `t2HeaderGlow`   |
| DRY CSS                                              | CSS custom properties in `:root`, shared `.card` / `.button` classes     |
| 2 CSS pages, identical HTML, distinct styling        | `css1.html` ↔ `css2.html` with `theme-light.css` ↔ `theme-dark.css`      |
| Each CSS page has animation that stops appropriately | Iteration counts on `animation:` (1 or 3 — not `infinite`)               |

## Running Locally

Because the service worker requires an HTTP origin (not `file://`), serve the folder:

```bash
# Python 3 — no install needed
cd portfolio
python3 -m http.server 8000

# …or Node
npx serve .
```

Then open <http://localhost:8000>.

## Deploying to Firebase Hosting (free tier, HTTPS included)

1. Install the Firebase CLI once:

   ```bash
   npm install -g firebase-tools
   ```

2. Log in:

   ```bash
   firebase login
   ```

3. Inside the `portfolio/` folder:

   ```bash
   firebase init hosting
   ```

   When prompted:
   - **Public directory:** `.` (the current folder — we don't have a `public/` subfolder)
   - **Single-page app?** `No`
   - **Overwrite index.html?** `No`

4. Deploy:

   ```bash
   firebase deploy --only hosting
   ```

   The CLI prints your live HTTPS URL (e.g. `https://your-project.web.app`).

## Testing the PWA

1. Open the deployed site in Chrome.
2. `F12` → **Application** → **Manifest** — confirm name and icons load.
3. **Application** → **Service Workers** — confirm `sw.js` is "activated and running".
4. **Network** tab → set throttling to **Offline** → reload the page. The site should still render from cache.
5. Lighthouse audit (Chrome DevTools → Lighthouse → PWA category) should tick the key PWA boxes.

## Content Notice

- All text content on the site was drafted by the author. AI was used collaboratively (AI Level 3 per the brief) to refine wording. The author critically reviewed every line.
- All **HTML and CSS code was hand-written** — no AI-generated code, no frameworks, no external libraries, per the brief's AI Guidance.
- All illustrations are custom SVGs authored from scratch; no third-party images are used.
