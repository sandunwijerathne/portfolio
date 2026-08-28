# Sandun Wijerathne — Portfolio

Personal portfolio site for **Sandun Wijerathne**, a Senior IT Systems & Network Administrator and Web Engineer. A single-page, animated showcase covering expertise, professional experience, education, and a searchable/filterable catalog of 245+ delivered client projects.

Live repo: [sandunwijerathne.github.io/portfolio
](https://sandunwijerathne.github.io/portfolio/)
## Features

- **Hero section** with animated stat counters (years of experience, traffic scaled, downtime reduction, projects delivered).
- **Core Expertise** grid covering systems administration, web engineering, security, cloud/networking, SEO, and DevOps.
- **Experience timeline** of professional roles.
- **Selected Portfolio** — a searchable, category-filterable grid of past projects, rendered dynamically from `js/sites.json`, with pagination via "Load More."
- **All Projects catalog** (`all-projects.html`) — the full project list in one browsable page.
- **Ambient UI effects** — particle canvas background, scroll progress bar, cursor glow, fade-up scroll animations, and subtle UI sound effects (Web Audio API).
- **Education & Qualifications** and **Contact** sections with social links.

## Tech Stack

Plain HTML5, CSS3, and vanilla JavaScript — no build step or framework dependencies.

- `index.html` — main landing page (hero, expertise, experience, portfolio preview, education, contact)
- `all-projects.html` — full project catalog page
- `css/style.css` — all styling
- `js/main.js` — page interactions, animations, and UI sound effects
- `js/portfolio.js` — portfolio grid rendering, search, and category filtering (used on the landing page)
- `js/all-projects.js` — project catalog rendering/filtering (used on `all-projects.html`)
- `js/sites-data.js` / `js/sites.json` — project data source (title, URL, category) powering both project listings
- `assets/` — background images

## Getting Started

No build tools or dependencies are required. Just open `index.html` in a browser, or serve the folder with any static file server:

```bash
npx serve .
```

or, if you have PHP installed:

```bash
php -S localhost:8000
```

Then visit `http://localhost:8000`.

## Updating Project Listings

Add or edit entries in [`js/sites.json`](js/sites.json) — each entry needs a `url`, `title`, and `category`. Both the homepage portfolio grid and the full catalog page (`all-projects.html`) read from this file, so a single edit updates both views. Category filter tabs and counts on the homepage are defined in `index.html` and should be kept in sync with the categories used in `sites.json`.

## Deployment

This is a static site — deploy by pushing the contents of this repository to any static host (GitHub Pages, Netlify, Vercel, or a plain web server / cPanel document root).
