# Design Document: Toman Currency Symbol (Figma + Bilingual SEO Landing Page)

**Date:** 2026-12-30  
**Repository:** `/home/kayhan/code/toman` (`https://github.com/kehiy/toman.git`)  
**License:** MIT (Kayhan Sepanta, 2026)

---

## 1. Intent & Why

Iran's everyday currency unit is the **Toman** (تومان), equal to **10 Iranian Rials (1 IRT = 10 IRR)** (dropping one zero from IRR) and commonly referenced in software and commerce as **IRT**. Despite daily use across Iranian fintech, e-commerce, POS systems, and invoices, there is no widely adopted, dedicated geometric currency symbol comparable to `$`, `€`, or `﷼`.

This project turns the author's geometric sketch of the word **تومان** into an open-source, production-ready monochrome symbol system—implemented cleanly in **Figma** (via the browser) with usage guidelines and UI examples, and published via a **bilingual (Persian RTL + English LTR), SEO-optimized landing page** aimed at **Persian and Iranian designers and developers**.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
1. **Faithful Vector Symbol:** Translate the provided sketch into a mathematically clean, scalable monochrome SVG (`currentColor`, plus explicit black and white variants) preserving its exact silhouette, uniform upward-right slant angle, vertical stems, enclosed counters, and diagonal/vertical stroke cuts.
2. **Figma Implementation (Browser Only):** Build a clean, black-and-white Figma file containing:
   - Master symbol component with Light and Dark variants and standard icon sizes.
   - A structured Construction & Usage Guide (grid/slant proportions, clearspace, minimum size, monochrome rules, do's & don'ts).
   - 3–4 small real-world UI examples (price tag, fintech wallet card, invoice/checkout row, inline typography pairing).
3. **Bilingual SEO Landing Page:** Build a zero-build static website in the repo ready for GitHub Pages, with dedicated Persian (`fa`, RTL) and English (`en`, LTR) pages, full technical SEO, interactive preview controls, one-click SVG/code copying, downloadable assets, usage documentation, and a link to the Figma file.

### Non-Goals
- Filing a formal Unicode Consortium proposal or publishing an npm/icon-font package in this iteration.
- Color themes, gradients, or multi-tone brand variations (strictly Black & White).
- Introducing Node/bundler build tooling into the repository.

### Anti-Goals
- Altering the core letterforms or proportions of the user's sketch.
- Using Figma MCP (explicitly excluded; all Figma work uses the browser).
- Rendering all text solely via client-side JavaScript in a way that hides Persian or English copy from search engines.

---

## 3. Constraints

- **Figma Tooling:** Must use the `browser` subagent on `figma.com` (never Figma MCP). Requires an authenticated Figma session in the browser (user will be prompted to log in if not signed in).
- **Color Palette:** Strictly Black & White monochrome (`#0A0A0A` / `#000000` and `#FFFFFF`, with subtle neutral grays only where needed for grid lines or hairline borders).
- **Existing Repo State:** Currently contains only `README.md` and `LICENSE` (MIT, Kayhan Sepanta). No build pipeline exists.

---

## 4. Approaches Considered

1. **SVG-First Master + Figma Import + Zero-Build Bilingual Static Site (Selected)**
   - Craft the mathematically precise master SVG locally first, verify it visually against the sketch, then import it into Figma via the browser to assemble the component variants, guide, and UI examples. Build the landing page as zero-build static HTML/CSS/JS with static Persian and English entry points.
   - *Trade-offs:* Guarantees exact geometric parity between Figma and web assets with zero build dependencies; requires plain HTML/CSS maintenance for two language pages.
2. **Figma-First Manual Drawing + Static Site**
   - Draw the vector directly inside Figma's web editor using mouse/pen tools, export SVG back to the repo, and build the site.
   - *Trade-offs:* Originates inside Figma, but driving Figma's Pen tool via browser automation is slower and less accurate for uniform parallel slant cuts.
3. **SVG-First Master + Astro Static Site Generator**
   - Use Astro to compile localized `/en` and `/fa` pages.
   - *Trade-offs:* Adds `package.json`, dependencies, and a CI build step to an otherwise dependency-free symbol repository.

---

## 5. Detailed Design

### 5.1 Vector Symbol Architecture (`assets/`)
**Reference Sketch:** `/home/kayhan/.gemini/antigravity/brain/fd2e5f8c-ae33-41af-afce-1d3dc01920e4/.user_uploaded/media_1798628503946_f5615945.webp` (uploaded by the author). Exact SVG path coordinates and slant angle will be measured directly from this image.

The sketch's geometry consists of:
- Strictly vertical stems (`90°`) paired with uniformly slanted horizontal bars (measured directly from the sketch, ~`14°–15°` upward-right).
- Left vertical stem with a detached slanted-top cap above the main crossbar, descending into the lower-left `م` loop (with an enclosed counter).
- Upper crossbar extending slightly left of the stem and running upward-right, separated by a crisp gap from a detached upper-right parallel bar.
- Lower-middle `و` block with an enclosed counter and a vertical descender stem (angled bottom cut), extending upward-right into the lower parallel bar.

**Files produced:**
- `assets/toman.svg` — Primary inline/icon SVG using `fill="currentColor"` on a clean square `viewBox` (with optical centering for `1em` inline text alignment).
- `assets/toman-black.svg` — Explicit `#0A0A0A` monochrome mark for light backgrounds.
- `assets/toman-white.svg` — Explicit `#FFFFFF` monochrome mark for dark backgrounds.
- `assets/og-image.png` (or `.svg` + PNG export) — High-contrast monochrome social preview card (`1200×630`).
- `assets/favicon.svg` — Simplified/crisp dark/light adaptive favicon (`prefers-color-scheme`).
- `assets/toman-symbol-pack.zip` *(Builder Call)* — Pre-packaged static ZIP archive committed alongside the individual SVGs, containing `toman.svg`, `toman-black.svg`, `toman-white.svg`, PNG exports (`64px`, `256px`, `512px`), and `LICENSE` so the Hero "Download Pack" button works with zero runtime dependencies.

### 5.2 Figma File Structure (via Browser)
Create a new Figma Design file titled **`Toman Currency Symbol (IRT)`** with a monochrome editorial layout organized into three clearly labeled frames on the canvas:

1. **Frame 1: Symbol & Variants**
   - Master Component (`Toman Symbol`) with `Theme = Dark-on-Light` (`#0A0A0A` on `#FFFFFF`) and `Theme = Light-on-Dark` (`#FFFFFF` on `#0A0A0A`).
   - Size scale strip showing optical clarity at `16px`, `24px`, `32px`, `48px`, and `96px`.
2. **Frame 2: Construction & Usage Guide**
   - **Geometry & Grid:** Visual overlay showing the `90°` vertical axis, the shared upward-right slant angle, and counter proportions.
   - **Clearspace:** Minimum padding rule (`0.25w` / `x`-unit margin on all sides).
   - **Minimum Size:** `14px` height for digital UI, `5mm` for print.
   - **Monochrome Rules:** Black on White / White on Black only.
   - **Do's & Don'ts:** 4–6 small visual tiles (Keep upright & unstretched; Keep counters open; No gradients/drop shadows; No low-contrast fills).
3. **Frame 3: Small UI Examples**
   - **E-Commerce Price Tag:** Monochrome product card showing `۲۵۰,۰۰۰` + Toman symbol.
   - **Fintech Wallet Card:** Dark-mode balance card (`۱۲,۴۸۰,۰۰۰` + symbol, `۱ تومان = ۱۰ ریال` / `1 IRT = 10 IRR`).
   - **Checkout / Invoice Summary:** Clean tabular alignment of subtotal, discount, and total with the symbol.
   - **Inline Typography Pairing:** `16px` Persian and English sentences showing inline baseline alignment (`1em`).

*(Once the Figma file is created and finalized, capture its share/view URL if accessible so the landing page's "Open in Figma" button links directly to it, or link to the Figma Community/file placeholder if private.)*

### 5.3 Bilingual SEO Landing Page
**Routing & Localization (Author's Proposal):**
- `/` (`index.html`, `lang="fa"`, `dir="rtl"`): Primary **Persian** landing page tailored to Iranian designers and developers.
- `/en/` (`en/index.html`, `lang="en"`, `dir="ltr"`): Full **English** landing page for international developers, documentation, and English searches (`Toman symbol`, `IRT currency SVG`).
- Instant language switcher (`فارسی / English`) in the sticky top bar navigating cleanly between `/` and `/en/`.

**Page Sections (Shared Architecture, Strictly Black & White):**
1. **Header:** Symbol mark, project name, anchor links (Preview, Guide, Examples, Usage), language toggle, GitHub repo link.
2. **Hero:** High-contrast display of the symbol, concise explanation (`1 Toman = 10 IRR / IRT`), primary CTA buttons: **Copy SVG**, **Download Pack**, **View in Figma**.
3. **Interactive Preview Playground:**
   - Toggle **Light / Dark** surface.
   - Size slider (`16px` – `128px`).
   - Live inline-price preview input (`۲۵۰,۰۰۰` / `250,000`) showing `1em` optical alignment with Persian (`Vazirmatn`) and English (`Inter` / system sans) fonts.
4. **Construction & Usage Guide:** Clean vector/HTML diagram of clearspace, slant angle, minimum sizes, monochrome swatches, and Do/Don't rules mirroring the Figma guide.
5. **UI Examples:** Rendered live HTML/CSS versions of the 4 small monochrome examples (Price Tag, Wallet Card, Invoice Table, Inline Text).
6. **For Developers & Designers (Usage Details):**
   - Tabbed copyable code snippets: **Inline SVG**, **CSS (`currentColor` & baseline alignment)**, **React / JSX**, and **HTML `<img>`**.
   - Direct download buttons for `toman.svg`, `toman-black.svg`, and `toman-white.svg`.
   - Open-source **MIT License** & attribution summary (`Kayhan Sepanta`).
7. **Footer:** Repo link, MIT License, FAQ / IRT-IRR conversion note.

**SEO & Discoverability:**
- Distinct localized `<title>` and `<meta name="description">` on both `index.html` and `en/index.html`.
- `<link rel="canonical">` and bidirectional `<link rel="alternate" hreflang="fa" ...>`, `hreflang="en"`, `hreflang="x-default"`.
- Open Graph (`og:title`, `og:description`, `og:image`, `og:locale`) and Twitter Card metadata.
- JSON-LD (`CreativeWork` + `FAQPage`) covering Toman vs IRR/IRT definition, SVG/CSS usage, and MIT licensing.
- `robots.txt` and `sitemap.xml` configured for `https://kehiy.github.io/toman/` (with clean relative paths so local preview and GitHub Pages both work cleanly).
- Semantic landmarks (`<header>`, `<main>`, `<section>`, `<footer>`), single `<h1>`, descriptive `alt`/`aria-label` attributes.

**Typography & Self-Hosting *(Builder Call)*:**
- Self-host lightweight `Vazirmatn` `.woff2` weights (`400`, `600`, `700`, SIL OFL) under `assets/fonts/` (with `OFL.txt` attribution) rather than relying on external CDNs like Google Fonts that are often slow or blocked in Iran, paired with a clean system fallback stack (`"Vazirmatn", Tahoma, "Inter", system-ui, -apple-system, sans-serif`).

### 5.4 Builder Decisions Left Open
- Exact SVG path coordinates and grid units derived by measuring the uploaded sketch.
- Exact CSS spacing, responsive breakpoints, and font fallback stack.
- Exact Figma canvas coordinates and frame dimensions.
