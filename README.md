<div align="center">

# MTN.Digitosphere

### The portfolio of Myo Thant Naing — AI & Agentic AI (in progress)

**[myothant.dev](https://myothant.dev)**

A multi-page React + TypeScript portfolio with live computer-science simulations, an AI chat agent,
3D WebGL scenes, seven interface languages and in-depth project case studies.

[![Deploy](https://github.com/johnathanMT/Myweb/actions/workflows/deploy.yml/badge.svg)](https://github.com/johnathanMT/Myweb/actions/workflows/deploy.yml)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?logo=tailwindcss&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-r184-000000?logo=threedotjs&logoColor=white)

<img src="docs/readme/hero-neural-field.gif" alt="Home page hero with the animated neural-attention field" width="900">

</div>

---

## Contents

1. [Highlights](#highlights)
2. [Tour of the site](#tour-of-the-site)
   - [Home](#1-home--)
   - [Projects & case studies](#2-projects--projects)
   - [Techno Science Lab](#3-techno-science-lab--lab)
   - [Stack](#4-stack--stack)
   - [About](#5-about--about)
   - [Exploring](#6-exploring--exploring)
   - [GitHub projects](#7-github-projects--github)
   - [Gallery, Sanctuary and more](#8-gallery-sanctuary-and-more)
3. [Themes, languages and mobile](#themes-languages-and-mobile)
4. [Tech stack](#tech-stack)
5. [Architecture](#architecture)
6. [Performance, accessibility and SEO](#performance-accessibility-and-seo)
7. [Security](#security)
8. [Getting started](#getting-started)
9. [Configuration](#configuration)
10. [Scripts](#scripts)
11. [Deployment](#deployment)
12. [Adding a project or case study](#adding-a-project-or-case-study)
13. [Project structure](#project-structure)
14. [Related repositories](#related-repositories)
15. [Contact](#contact)

---

## Highlights

| | |
|---|---|
| 🧠 **Live CS simulations** | Sorting algorithms, A\* pathfinding, an agentic-AI reasoning loop, a 2-qubit quantum circuit and an antimatter particle field — all running in the browser |
| 🤖 **AI chat agent** | "Ask my Portfolio" chat panel and a walking SVG robot that opens it |
| 📁 **Case studies** | Every featured project has a long-form page: problem, role, architecture, technical decisions and results |
| 🌐 **Seven languages** | English, 日本語, မြန်မာ, Tiếng Việt, नेपाली, Bahasa Indonesia, 中文 (case studies in EN / MM / JP) |
| 🌗 **Light & dark themes** | Obsidian-and-old-gold palette, set before first paint so there is no theme flash |
| 🧊 **3D & WebGL** | Neural-field hero, interactive visitor globe, and a full-screen 3D world built with React Three Fiber |
| ⚡ **Fast by design** | Every page is its own code-split chunk, prefetched on hover; heavy 3D loads only when it scrolls into view |
| 🔒 **Hardened** | Strict Content-Security-Policy, HSTS and permission headers; Markdown sanitised with DOMPurify |

---

## Tour of the site

### 1. Home — `/`

The landing page sets the tone: a full-screen **neural-attention field** (a canvas engine of nodes and
attention links that drift and pulse), the headline, and two calls to action.

Below the hero, a **profile summary** introduces the work, followed by the **Explore wheel** — a
dial you can drag, scroll or click. Each node opens a dedicated page, with a card that previews it.

<img src="docs/readme/explore-wheel.gif" alt="Explore wheel: dragging the dial to choose a destination page" width="900">

Further down, a **walking robot** paces a glass track. Clicking the stage opens the portfolio chat,
which answers questions about the work and background.

<img src="docs/readme/walking-agent.gif" alt="Walking SVG robot that opens the portfolio chat" width="900">

A floating **robot dock** at the bottom of every page gives one-tap access to each section; it hides
while you scroll down and returns when you scroll up.

---

### 2. Projects — `/projects`

**Featured Projects** shows production client sites, AI products and hardware builds as
browser-framed preview cards. Each card lists highlights and the real tech stack, and links to the
live site (or repository) and a case study.

<img src="docs/readme/featured-clocks.webp" alt="Featured project cards for the Live Sky Clock and the Christmas Sky Clock" width="900">

| Featured project | Type | Stack |
|---|---|---|
| May Dar We Dumpling Shop | Client site · Yangon | React, Vite, Tailwind CSS, Framer Motion, i18n |
| Sein Pan Electronic Shop | Client site · since 1989 | React, Vite, Tailwind CSS, i18n |
| Bean Boutique Coffee Shop | Shop site | React, Vite, Tailwind CSS, Framer Motion |
| The Mysterious Odyssey of Ko Myo Thant | Personal photo journey | Next.js, React Three Fiber, Cloudinary |
| Vedin — Vedic Astrology Platform | Full-stack AI product | React 19, ASP.NET Core 8, MySQL, Google Gemini, Docker |
| Gemini AI LINE Bot | AI assistant | Python, Flask, Google Gemini, LINE Messaging API |
| Live Sky Clock — Tazaungdaing | IoT · M5Stack | MicroPython, UIFlow2, Open-Meteo |
| **Christmas Sky Clock** *(new)* | IoT · M5Stack | MicroPython, UIFlow2, Open-Meteo, GitHub Actions |

#### Case studies — `/projects/:slug`

Each featured project has a case-study page built from one reusable template:
**The Problem → My Role → Architecture → Hard Technical Decisions → Results & Learnings**.
The copy is written in English, Myanmar and Japanese and follows the visitor's language.

<p>
<img src="docs/readme/case-study-hero.webp" alt="Christmas Sky Clock case study header" width="49%">
<img src="docs/readme/case-study-demo.webp" alt="Christmas Sky Clock case study demo grid and problem section" width="49%">
</p>

The page ends with **Live from the editor**: a code window that types out real C# / .NET lessons with
syntax highlighting, line numbers and a blinking cursor.

<img src="docs/readme/live-code.gif" alt="Live code window typing a C# controller" width="900">

---

### 3. Techno Science Lab — `/lab`

Interactive simulations, each loaded as its own chunk so they stream in independently.

<img src="docs/readme/lab-top.webp" alt="Techno Science Lab header" width="900">

**Algorithm Lab** — real sorting algorithms and A\* pathfinding, animated step by step. Frames are
precomputed and played on a timer, so the page never blocks.

<img src="docs/readme/algorithm-lab.gif" alt="Algorithm Lab: quick sort animation" width="900">

**Agentic AI** — the agent loop *Plan → Call Tool → Observe → Reflect → Answer*. A pulse travels
between nodes while a terminal log types out each step.

<img src="docs/readme/agentic-ai-flow.gif" alt="Agentic AI reasoning loop animation" width="900">

**Quantum Lab** — a genuine 2-qubit circuit simulator. Place H, X and Z gates and CNOTs, then watch
the state vector and measurement probabilities update, computed with complex amplitudes.

<img src="docs/readme/quantum-lab.webp" alt="Quantum Lab: 2-qubit circuit and measurement probabilities" width="900">

**Matter meets antimatter** — a canvas particle field where electrons and positrons annihilate into
photon flashes. Click to inject a burst. The loop pauses whenever the section is off-screen.

<img src="docs/readme/antimatter.gif" alt="Antimatter particle simulation" width="900">

---

### 4. Stack — `/stack`

"AI Engineering my way — from care to code": a narrative of the move into software engineering,
next to the working stack grouped into Frontend, Backend & API, and Data & Cloud.

<img src="docs/readme/tech-stack.webp" alt="Stack page: narrative and technology cards" width="900">

---

### 5. About — `/about`

The story and background, a career and education timeline, a personal philosophy, and a book of
techno-science poems. **Core Competencies** are drawn as a spider web: six sectors around a central
hub, and hovering a skill lights up its whole sector.

<img src="docs/readme/skill-web.webp" alt="Core competencies drawn as an interactive spider web" width="900">

---

### 6. Exploring — `/exploring`

Curiosities, articles, travel chronicles and a **3D visitor globe** (react-globe.gl). The visitor's
country lights up in the accent colour. The ~1.4 MB three.js payload is fetched only when the
globe scrolls into view.

<img src="docs/readme/visitor-globe.webp" alt="3D visitor globe" width="900">

---

### 7. GitHub projects — `/github`

A catalogue of repositories — AI bots, IoT hardware, full-stack web apps and automation scripts —
with category, status, language and stack tags, plus links to source, demo and case study.

<img src="docs/readme/github-projects.webp" alt="GitHub projects page" width="900">

---

### 8. Gallery, Sanctuary and more

| Route | What it is |
|---|---|
| `/gallery` | Photo collection, a highlight video reel, and an infinite marquee of Myanmar's twelve monthly festivals |
| `/sanctuary` | A full-screen 3D world (React Three Fiber) where colleagues leave farewell memories |
| `/python`, `/studying`, `/bibliography` | Journey hubs: Python automation, study library, and a timeline from Myanmar to Japan |
| `bhoneminthikedin.com` | The Vedic astrology platform, now in its own repository |
| `public/*.html` | Static long-form pages (blog, articles, interest topics) served alongside the SPA |

A few private routes (admin and invitation pages) are excluded from search engines with `noindex`.

---

## Themes, languages and mobile

<p>
<img src="docs/readme/hero-dark.webp" alt="Home page in dark theme" width="49%">
<img src="docs/readme/projects-dark.webp" alt="Featured projects in dark theme" width="49%">
</p>

- **Themes** — a `data-theme` attribute on `<html>` drives the whole palette. The theme is applied
  before React paints (inline scripts are blocked by the CSP, so it runs from the entry module),
  follows the OS preference by default, and remembers a manual choice.
- **Languages** — the language switcher covers seven languages (`en`, `jp`, `mm`, `vn`, `ne`, `id`,
  `zh`). Typed helpers make a missing translation a compile-time error where a full set is required,
  and fall back to English elsewhere. Myanmar text is tagged `lang="my"` for correct fonts and screen
  readers.

<img src="docs/readme/hero-mm.webp" alt="Home page in Myanmar" width="900">

- **Mobile-first** — every page is designed for phones first; the robot dock, cards and simulations
  adapt to small screens.

<img src="docs/readme/mobile.webp" alt="Home, projects and case study on a phone" width="900">

---

## Tech stack

| Layer | Technology |
|---|---|
| **UI** | React 19, TypeScript 5.6, React Router 7 |
| **Build** | Vite 5, PostCSS, Autoprefixer |
| **Styling** | Tailwind CSS 3, custom design tokens (`index.css`, `signature.css`, `luxury.css`) |
| **Motion** | Framer Motion, GSAP, tsParticles |
| **3D / WebGL** | Three.js, React Three Fiber, drei, postprocessing, react-globe.gl, Draco-compressed GLB models |
| **Content** | Marked (Markdown) + DOMPurify, KaTeX types, simple-icons, lucide-react |
| **SEO** | react-helmet-async, generated sitemap and robots.txt, pre-rendered Open Graph pages |
| **Backend** *(separate service)* | C# / .NET REST API on Render with MySQL — powers chat, poems and dynamic content |
| **CI / Hosting** | GitHub Actions → GitHub Pages, or Vercel (`vercel.json`) |

---

## Architecture

```mermaid
flowchart LR
    subgraph Browser
        R[React Router<br/>code-split pages] --> L[SiteLayout<br/>Navbar · Robot dock · Footer]
        L --> P[Pages<br/>Home · Projects · Lab · Stack · About · Exploring]
        P --> D[(Typed data<br/>src/data/*.ts)]
        P --> W[WebGL chunks<br/>globe · 3D worlds<br/>lazy-loaded]
        P --> C[Portfolio chat]
    end
    C -->|HTTPS| API[.NET REST API<br/>on Render]
    API --> DB[(MySQL)]
    CI[GitHub Actions<br/>npm run build] --> HOST[GitHub Pages / Vercel<br/>myothant.dev]
    HOST --> Browser
```

- **Data-driven content.** Projects, case studies, galleries, footer links and translations live in
  typed modules under `src/data/`. Adding a project is a data change, not a component change.
- **One layout, many pages.** `SiteLayout` keeps the navbar, robot dock and footer mounted while
  pages swap. Full-screen 3D worlds render outside it.
- **Single source of truth for the domain.** `src/config/site.ts` reads `VITE_*` variables, so
  moving the site to a new domain means changing one value.
- **Legacy links still work.** Old hash URLs (`/#/sanctuary`) and single-page anchors (`/#projects`)
  redirect to the new routes.

---

## Performance, accessibility and SEO

**Performance**
- Every route is a separate chunk (`React.lazy`); hovering or focusing a nav link prefetches it.
- Heavy WebGL (globe, 3D worlds) waits until it is near the viewport (`DeferUntilVisible`).
- Animation loops pause when off-screen or in a hidden tab.
- Images are self-hosted WebP; 3D models are Draco-compressed (`scripts/optimize-glb.mjs`).
- Content-hashed asset names allow year-long immutable caching.

**Accessibility**
- `MotionConfig reducedMotion="user"` honours the OS *reduce motion* setting site-wide; animated
  sections fall back to a still frame or manual scrolling.
- Semantic landmarks, labelled sections and lists, visible focus rings and keyboard-reachable controls.
- Correct `lang` attributes for Myanmar and Japanese copy.

**SEO**
- Clean, indexable URLs with `BrowserRouter`, per-page titles and descriptions via `Seo`.
- `scripts/gen-sitemap.mjs` writes `sitemap.xml` and `robots.txt` on every build.
- `scripts/prerender-og.mjs` bakes Open Graph tags for crawlers that do not run JavaScript.

---

## Security

- **Content-Security-Policy** in `index.html` and `vercel.json`: no inline scripts, `object-src 'none'`.
- **HTTP headers** (Vercel): HSTS with preload, `X-Frame-Options: DENY`, `nosniff`, a strict
  referrer policy, and a `Permissions-Policy` that disables camera, microphone, geolocation and payment.
- **Sanitised Markdown**: user-facing Markdown is rendered with Marked and cleaned with DOMPurify.
- **No secrets in the bundle**: only public `VITE_*` values are compiled in; `.env` is git-ignored.

---

## Getting started

**Requirements:** Node.js 20+ and npm.

```bash
git clone https://github.com/johnathanMT/Myweb.git
cd Myweb
npm install            # .npmrc sets legacy-peer-deps for the 3D packages
cp .env.example .env   # optional: every value has a default
npm run dev            # http://localhost:5173
```

---

## Configuration

All settings are optional and baked in at **build time** (Vite only exposes `VITE_*` variables).
See [`.env.example`](.env.example).

| Variable | Default | Purpose |
|---|---|---|
| `VITE_SITE_URL` | `https://myothant.dev` | Canonical origin for SEO, canonical and Open Graph links |
| `VITE_BASE` | `/` (CI) | Path the site is served from — `/` on a custom domain, `/Myweb/` on a GitHub Pages project path |
| `VITE_API_URL` | Render API origin | Backend for chat and dynamic content |
| `VITE_CONTACT_EMAIL` | public address | Contact links |
| `VITE_LINE_URL` | LINE link | AI bot chat link |
| `VITE_IMMERSIVE_URL` | `https://immersive.myothant.dev` | Link to the separate immersive 3D build |
| `VITE_UNSPLASH_KEY` | *(unset)* | Optional cinematic images on Explore cards |
| `VITE_APP_MODE` | *(unset)* | `immersive` builds the heavy WebGL edition |

---

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server with hot reload |
| `npm run build` | Sitemap → `vite build` → token injection for static pages → Open Graph pre-render |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | `tsc --noEmit` over the app |
| `npm run test` | Vitest (configured for `src/**/*.test.ts`) |
| `npm run sitemap` | Regenerate `public/sitemap.xml` and `robots.txt` |
| `node scripts/optimize-glb.mjs` | Draco + WebP-compress 3D models |
| `node scripts/optimize-images.mjs` | Convert heavy PNG/JPG assets to WebP |

---

## Deployment

**GitHub Pages (CI)** — [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs on every
push to `main`: install → build (with `VITE_*` values from repository variables or safe defaults) →
upload → deploy. `public/CNAME` maps the site to **myothant.dev**.

**Vercel** — [`vercel.json`](vercel.json) adds SPA rewrites (unknown paths → `index.html`),
security headers and long-term caching for hashed assets.

---

## Adding a project or case study

1. Add a 960 × 600 WebP thumbnail to `public/projects/`.
2. Add a card to `CLIENT_PROJECTS` in [`src/data/clientProjects.ts`](src/data/clientProjects.ts).
3. Add the long-form copy (EN / MM / JP) to `CASE_STUDIES` in
   [`src/data/caseStudies.ts`](src/data/caseStudies.ts) and link it with the card's `caseStudy` slug.
4. Optionally list the repository in [`src/components/GitHubProjects.tsx`](src/components/GitHubProjects.tsx).
5. Run `npm run typecheck && npm run build`.

The new route `/projects/<slug>` works immediately — no router changes needed.

---

## Project structure

```
Myweb/
├── .github/workflows/deploy.yml   # build + deploy to GitHub Pages
├── docs/readme/                   # screenshots and GIFs used in this README
├── public/                        # static files: images, 3D models, reels, legacy HTML pages, CNAME
│   └── projects/                  # featured-project thumbnails (WebP)
├── scripts/                       # build helpers: sitemap, token injection, OG pre-render, optimisers
├── src/
│   ├── components/                # sections and widgets (hero, labs, globe, chat, case-study layout…)
│   ├── config/site.ts             # single source of truth for domain/env values
│   ├── context/LangContext.tsx    # language state (persisted)
│   ├── data/                      # typed content: projects, case studies, galleries, translations
│   ├── hooks/                     # theme, in-view, reveal and gallery hooks
│   ├── layouts/SiteLayout.tsx     # persistent navbar, robot dock and footer
│   ├── pages/                     # one file per route
│   ├── routes.ts                  # lazy route registry + prefetch + legacy redirects
│   └── main.tsx                   # entry: theme, providers, router
├── index.html                     # shell with CSP
├── vercel.json                    # rewrites, security headers, caching
└── vite.config.ts                 # base path and build output
```

---

## Related repositories

| Repository | Description |
|---|---|
| [x_mas_sky_clock](https://github.com/johnathanMT/x_mas_sky_clock) | Christmas Sky Clock for M5Stack Core (MicroPython) |
| [-live-sky-clock-m5stack_-Tazaungdaing_version](https://github.com/johnathanMT/-live-sky-clock-m5stack_-Tazaungdaing_version) | Live Sky Clock — Tazaungdaing edition |
| [bean-boutique-coffee-shop](https://github.com/johnathanMT/bean-boutique-coffee-shop) | Bean Boutique Coffee Shop site |

---

## Contact

- Website — [myothant.dev](https://myothant.dev)
- GitHub — [@johnathanMT](https://github.com/johnathanMT)
- Email — via the contact links on the site

<div align="center">

**MTN.Digitosphere** · Engineered in Tokyo

</div>
