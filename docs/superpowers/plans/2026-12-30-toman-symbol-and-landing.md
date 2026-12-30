# Toman Currency Symbol & Bilingual SEO Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Vectorize the author's Toman (`تومان` / `IRT`) sketch into a monochrome SVG system, implement it in Figma via the browser with a guide and UI examples, and ship a zero-build bilingual (Persian RTL + English LTR) SEO landing page in the repository.

**Architecture:** Author a mathematically clean master SVG first from pixel measurements of the sketch, then import those exact SVGs into a new monochrome Figma file via the browser (`browser` subagent) to assemble the component variants, construction/usage guide, and 4 small UI examples. Finally, build static Persian (`/index.html`) and English (`/en/index.html`) pages sharing `styles.css`, `script.js`, self-hosted `Vazirmatn` `.woff2` fonts, and downloadable assets for GitHub Pages.

**Tech Stack:** Precision SVG (`currentColor` + monochrome variants), Python 3 (`PIL`, `numpy`, `xml.etree.ElementTree`, `zipfile`) for measurement/packaging/verification, Chromium headless for PNG rasterization & visual checks, Figma Web via `browser` subagent, Semantic HTML5 + CSS3 + Vanilla JS.

**Spec:** `docs/superpowers/specs/2026-12-30-toman-symbol-and-landing-design.md`

## Global Constraints

- **Figma Tooling:** Must use the `browser` subagent on `figma.com` (never Figma MCP).
- **Color Palette:** Strictly Black & White monochrome (`#0A0A0A` / `#000000` and `#FFFFFF`, with neutral grays only for hairline borders or grid annotations).
- **Zero-Build Repo:** No Node, `package.json`, bundlers, or JS frameworks; pure static HTML/CSS/JS deployable directly on GitHub Pages.
- **Faithful Geometry:** Preserve the exact letterforms, vertical stems, shared upward-right slant angle, enclosed counters, and diagonal/vertical stroke cuts from the reference sketch (`/home/kayhan/.gemini/antigravity/brain/fd2e5f8c-ae33-41af-afce-1d3dc01920e4/.user_uploaded/media_1798628503946_f5615945.webp`).
- **License & Attribution:** MIT License (`Kayhan Sepanta`, 2026); self-hosted `Vazirmatn` font requires SIL OFL attribution (`assets/fonts/OFL.txt`).

## Review Focus

1. **Counter winding / filled loops:** The two enclosed counters (`م` and `و` loops) could render filled solid if SVG subpath winding or `fill-rule` is wrong -> Task 1 renders `assets/toman-black.svg` to PNG and verifies open white counters visually and programmatically.
2. **Figma browser login or SVG paste/import friction:** Figma requires user authentication and clean SVG import -> Task 2 stages uploadable SVGs in `browser_sandbox/uploads/`, pauses cleanly for user sign-in if unauthenticated, and verifies the rendered Figma canvas via `BROWSER_HOST_FACTS` screenshot.
3. **GitHub Pages subpath breakage (`/toman/` vs `/`):** Hardcoded root-absolute paths (`/assets/...`) break on `kehiy.github.io/toman/` -> Task 4 uses relative links (`assets/...` on `/` and `../assets/...` on `/en/`) and verifies every local asset reference resolves on disk.
4. **RTL/LTR mobile overflow (`390px`):** Fixed-width code blocks, grid diagrams, or UI cards can cause horizontal scroll on mobile -> Task 3 uses CSS logical properties and `overflow-x: auto` on `<pre>` blocks, and Task 4 verifies zero horizontal overflow at `390×844` and `1280×800` in headless Chromium.
5. **External font blocking inside Iran:** Relying on Google Fonts causes broken typography for Iranian users -> Task 3 self-hosts verified `wOF2` font files in `assets/fonts/` with a system fallback stack.

---

### Task 1: Precision Vectorization & Monochrome Asset Pack

**Files:**
- Create: `assets/toman.svg`
- Create: `assets/toman-black.svg`
- Create: `assets/toman-white.svg`
- Create: `assets/favicon.svg`
- Create: `assets/toman-64.png`
- Create: `assets/toman-256.png`
- Create: `assets/toman-512.png`
- Create: `assets/og-image.png`
- Create: `assets/toman-symbol-pack.zip`

**Interfaces:**
- Consumes: `/home/kayhan/.gemini/antigravity/brain/fd2e5f8c-ae33-41af-afce-1d3dc01920e4/.user_uploaded/media_1798628503946_f5615945.webp`
- Produces:
  - `assets/toman.svg` (`viewBox="0 0 128 128"`, `fill="currentColor"`, clean `<path>` elements)
  - `assets/toman-black.svg` (`#0A0A0A`) and `assets/toman-white.svg` (`#FFFFFF`)
  - `assets/toman-symbol-pack.zip` containing `toman.svg`, `toman-black.svg`, `toman-white.svg`, `toman-64.png`, `toman-256.png`, `toman-512.png`, `LICENSE`
  - `assets/og-image.png` (`1200×630` monochrome social preview)

- [ ] **Step 1: Measure sketch geometry with Python**
  Write a one-off Python script in `<Artifact Directory Path>/scratch/measure_sketch.py` using `PIL` and `numpy` to threshold the reference `.webp`, extract bounding boxes, vertical stem x-positions, counter bounding boxes, and linear-regression slope of the slanted bars. Run it and record the exact angle and proportional ratios.

- [ ] **Step 2: Author `assets/toman.svg`, `assets/toman-black.svg`, `assets/toman-white.svg`, and `assets/favicon.svg`**
  Using the measured proportions, construct `assets/toman.svg` on `viewBox="0 0 128 128"` with `fill="currentColor"` (using `fill-rule="evenodd"` or opposite winding for the two counters so they remain transparent cutouts). Derive `assets/toman-black.svg` (`fill="#0A0A0A"`), `assets/toman-white.svg` (`fill="#FFFFFF"`), and `assets/favicon.svg` (monochrome adaptive mark with `@media (prefers-color-scheme: dark)`).

- [ ] **Step 3: Rasterize PNGs, build `assets/og-image.png`, and verify silhouette parity**
  Render `assets/toman-black.svg` (and `toman-white.svg`) via headless Chromium / `PIL` into `assets/toman-64.png`, `assets/toman-256.png`, `assets/toman-512.png`, and `assets/og-image.png` (`1200×630` monochrome card featuring the symbol, `"تومان / Toman"`, and `"IRT · 1/10 IRR"`). Run a verification check ensuring:
  - All 4 SVGs parse cleanly via `python3 -c "import xml.etree.ElementTree as ET; ..."`
  - `toman-256.png` has non-zero transparent counters inside both `م` and `و` loops (verified programmatically by sampling pixel values inside both counter centers)
  - Visually inspect rendered `toman-256.png` side-by-side against the original sketch with `read_file`.

- [ ] **Step 4: Package `assets/toman-symbol-pack.zip` and verify archive**
  Run `zip -j assets/toman-symbol-pack.zip assets/toman.svg assets/toman-black.svg assets/toman-white.svg assets/toman-64.png assets/toman-256.png assets/toman-512.png LICENSE` and verify with `unzip -l assets/toman-symbol-pack.zip` that all 7 files are present and non-empty.

- [ ] **Step 5: Commit Task 1**
  ```bash
  git add assets/ && git commit -m "feat: add monochrome Toman symbol SVG, PNG exports, and asset pack"
  ```

---

### Task 2: Figma Implementation via Browser

**Files:**
- Stage (artifact sandbox): `<Artifact Directory Path>/browser_sandbox/uploads/toman-black.svg`
- Stage (artifact sandbox): `<Artifact Directory Path>/browser_sandbox/uploads/toman-white.svg`
- Stage (artifact sandbox): `<Artifact Directory Path>/browser_sandbox/references/sketch.webp`
- Record output: Figma file share/view URL (saved for Task 4 & `README.md`)

**Interfaces:**
- Consumes: `assets/toman-black.svg`, `assets/toman-white.svg`, reference `.webp`
- Produces: Public/accessible Figma Design file URL titled `Toman Currency Symbol (IRT)` (or verified fallback note if workspace permissions restrict link sharing)

- [ ] **Step 1: Stage SVG upload files and reference image for the `browser` subagent**
  Copy `assets/toman-black.svg` and `assets/toman-white.svg` into `<Artifact Directory Path>/browser_sandbox/uploads/` and copy the reference sketch into `<Artifact Directory Path>/browser_sandbox/references/sketch.webp`.

- [ ] **Step 2: Launch `browser` subagent (`Model: "flash"`) to open Figma and create the file**
  Direct the `browser` subagent to `https://www.figma.com`:
  - If unauthenticated, pause immediately and report login needed so the user can sign in via the browser pane, then resume via `send_message` with the same `conversationId`.
  - Create a new Figma Design file named `Toman Currency Symbol (IRT)`.
  - Import `toman-black.svg` and `toman-white.svg` from `browser_sandbox/uploads/`.

- [ ] **Step 3: Assemble the 3 monochrome frames in Figma**
  Within the same `browser` session, organize the canvas into three clean Black & White frames (`#FFFFFF` / `#0A0A0A`):
  1. **Frame 1 — `Symbol & Variants`:** Master component (`Toman Symbol`) with Light (`#0A0A0A` on `#FFFFFF`) and Dark (`#FFFFFF` on `#0A0A0A`) variants, plus `16 / 24 / 32 / 48 / 96px` size scale strip.
  2. **Frame 2 — `Construction & Usage Guide`:** Bilingual FA/EN specs showing the shared upward-right slant angle + `90°` vertical axes, `0.25w` clearspace frame, `14px` digital / `5mm` print minimum size, `#0A0A0A` & `#FFFFFF` swatches, and 4 visual Do/Don't tiles.
  3. **Frame 3 — `Small UI Examples`:** 4 monochrome UI cards: E-Commerce Price Tag (`۲۵۰,۰۰۰` + symbol), Dark Fintech Wallet Card (`۱۲,۴۸۰,۰۰۰` + symbol, `۱ تومان = ۱۰ ریال`), Checkout Invoice Summary Row, and `16px` Inline Typography Pairing (Persian & English).

- [ ] **Step 4: Capture Figma file URL & verify screenshot via `BROWSER_HOST_FACTS`**
  Copy the Figma share/file URL (enable "Anyone with the link can view" if appropriate/permitted) and verify the final canvas appearance against `BROWSER_HOST_FACTS` screenshot path.

---

### Task 3: Self-Hosted Typography, Monochrome Design System & Interactive JS

**Files:**
- Create: `assets/fonts/vazirmatn-400.woff2`
- Create: `assets/fonts/vazirmatn-600.woff2`
- Create: `assets/fonts/vazirmatn-700.woff2`
- Create: `assets/fonts/OFL.txt`
- Create: `styles.css`
- Create: `script.js`

**Interfaces:**
- Consumes: `assets/toman.svg`
- Produces:
  - `styles.css` exposing classes: `.site-header`, `.hero`, `.playground`, `.guide-grid`, `.examples-grid`, `.code-tabs`, `.toman-icon` (`height: 1em; width: 1em; vertical-align: -0.15em; fill: currentColor;`)
  - `script.js` wiring `[data-copy-svg]`, `[data-theme-toggle]`, `[data-size-range]`, `[data-price-input]`, `[data-tab-btn]` / `[data-tab-panel]`, and `[data-copy-code]`

- [ ] **Step 1: Fetch and verify self-hosted `Vazirmatn` `.woff2` weights (`400`, `600`, `700`) and `OFL.txt`**
  Download official `Vazirmatn` `.woff2` files (or `@fontsource/vazirmatn` / GitHub `rastikerdar/vazirmatn` release) and `OFL.txt` into `assets/fonts/`. Verify each `.woff2` starts with magic bytes `wOF2` (`python3 -c 'for f in [...]: assert open(f,"rb").read(4)==b"wOF2"'`).

- [ ] **Step 2: Author `styles.css`**
  Implement the strictly Black & White editorial stylesheet using CSS custom properties (`--bg: #ffffff; --fg: #0a0a0a; --muted: #525252; --border: #e5e5e5;`), `@font-face` for `Vazirmatn`, system English sans/mono stack, CSS logical properties (`margin-inline`, `padding-inline`, `text-align: start`) so both `dir="rtl"` and `dir="ltr"` work identically, responsive grids (`@media (max-width: 768px)`), `overflow-x: auto` on code blocks, and `.toman-icon` optical inline alignment.

- [ ] **Step 3: Author `script.js`**
  Implement vanilla ES6 interactive behaviors without external dependencies:
  - `copySvg(buttonEl)`: reads the embedded symbol SVG markup and copies to `navigator.clipboard` with temporary `"Copied!"` / `"کپی شد!"` feedback read from `data-copied-label`.
  - `initPlayground()`: binds Light/Dark surface toggle (`data-surface="light" | "dark"`), range slider (`16`–`128px`), and editable price string updating live preview elements.
  - `initCodeTabs()`: switches active code tab (`svg`, `css`, `react`, `img`) with `aria-selected` and copies active `<pre><code>` text on click.

- [ ] **Step 4: Verify CSS/JS syntax & font assets**
  Run `python3` / headless Chromium check verifying `assets/fonts/*.woff2` headers are valid and `script.js` parses with zero syntax errors (`node --check script.js` if `node` is present, or Chromium execution in Task 4).

- [ ] **Step 5: Commit Task 3**
  ```bash
  git add assets/fonts/ styles.css script.js && git commit -m "feat: add self-hosted Vazirmatn fonts, monochrome styles, and interactive JS"
  ```

---

### Task 4: Bilingual SEO Landing Pages, Metadata & Repo Docs

**Files:**
- Create: `index.html` (`lang="fa"`, `dir="rtl"`)
- Create: `en/index.html` (`lang="en"`, `dir="ltr"`)
- Create: `robots.txt`
- Create: `sitemap.xml`
- Modify: `README.md`

**Interfaces:**
- Consumes: `assets/toman*.svg`, `assets/toman-symbol-pack.zip`, `assets/og-image.png`, `assets/favicon.svg`, `styles.css`, `script.js`, Figma file URL from Task 2
- Produces: Complete static bilingual site at `/` and `/en/` + SEO crawlers + updated `README.md`

- [ ] **Step 1: Author `index.html` (`lang="fa"`, `dir="rtl"`)**
  Build the Persian landing page with:
  - SEO head: `<title>نماد ارز تومان (IRT) — راهنما، SVG و فایل فیگما</title>`, `<meta name="description">`, `<link rel="canonical" href="https://kehiy.github.io/toman/">`, `<link rel="alternate" hreflang="fa" ...>`, `hreflang="en"`, `hreflang="x-default"`, Open Graph (`fa_IR`), Twitter card (`assets/og-image.png`), JSON-LD (`CreativeWork` + `FAQPage` in Persian).
  - Sections: Sticky Header (with `English` link to `en/`), Hero (symbol display, `۱ تومان = ۱۰ ریال · IRT`, Copy SVG / Download Pack `assets/toman-symbol-pack.zip` / Open in Figma), Interactive Preview Playground, Construction & Usage Guide (with inline SVG construction diagram showing slant angle, clearspace `0.25w`, `14px`/`5mm` min size, monochrome swatches, Do/Don't tiles), 4 UI Examples (Price Tag, Dark Wallet Card, Invoice Row, Inline Text), Developer Snippets (Inline SVG, CSS, React/JSX, HTML `<img>`) + Individual SVG Downloads, Footer (MIT License, Kayhan Sepanta).

- [ ] **Step 2: Author `en/index.html` (`lang="en"`, `dir="ltr"`)**
  Build the matching English landing page using relative `../assets/...`, `../styles.css`, `../script.js`, switching back to `../` for Persian (`فارسی`), with localized English `<title>`, `<meta name="description">`, `hreflang` tags, `en_US` Open Graph, and English JSON-LD (`CreativeWork` + `FAQPage` covering Toman vs IRR/IRT).

- [ ] **Step 3: Author `robots.txt`, `sitemap.xml`, and update `README.md`**
  - `robots.txt`: allow all + `Sitemap: https://kehiy.github.io/toman/sitemap.xml`.
  - `sitemap.xml`: list `https://kehiy.github.io/toman/` and `https://kehiy.github.io/toman/en/` with `<xhtml:link rel="alternate" hreflang=...>` annotations.
  - `README.md`: showcase `assets/toman-black.svg`, explain Toman (`IRT` = 1/10 `IRR`), link to the live landing page & Figma file, show quick Inline SVG / CSS snippet, and state MIT License.

- [ ] **Step 4: Automated SEO, link integrity, and headless Chromium visual/layout verification**
  Run a comprehensive verification script (serving `/home/kayhan/code/toman` on a temporary `python3 -m http.server` port during verification) that checks:
  1. Valid XML/HTML structure, single `<h1>`, matching `<html lang>` / `dir`, reciprocal `hreflang` tags, and valid JSON-LD on both `index.html` and `en/index.html`.
  2. Every `href` and `src` in both HTML files resolves to an existing file on disk.
  3. Headless Chromium renders `http://127.0.0.1:<port>/` and `http://127.0.0.1:<port>/en/` at both `1280×800` and `390×844` with zero console/page errors, zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`), interactive playground & code-tab DOM updates working, and saves screenshots to `<Artifact Directory Path>/scratch/` for visual inspection with `read_file`.

- [ ] **Step 5: Commit Task 4**
  ```bash
  git add index.html en/index.html robots.txt sitemap.xml README.md && git commit -m "feat: add bilingual SEO landing pages, sitemap, and documentation"
  ```
