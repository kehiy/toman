# Toman (IRT), Short «ت» & Bit (BTC) Currency Symbols · نماد ارز تومان و بیت

<p align="center">
  <img src="assets/toman-black.svg" width="128" height="128" alt="Toman currency symbol">
  &nbsp;&nbsp;&nbsp;
  <img src="assets/toman-short-black.svg" width="128" height="128" alt="Toman short symbol">
  &nbsp;&nbsp;&nbsp;
  <img src="assets/bit-black.svg" width="128" height="128" alt="Bit Bitcoin symbol">
</p>

An open-source, monochrome geometric symbol family for the **Iranian Toman** (`1 Toman = 10 IRR`, commonly denoted as **IRT**), a compact **Short Toman («ت»)** mark for small UIs, and a **Bit («بیت»)** symbol for **Bitcoin (BTC)**.

- **Landing Page (FA):** https://toman.kehiy.net/
- **Landing Page (EN):** https://toman.kehiy.net/en/
- **Figma File:** https://www.figma.com/design/TPxtIjLdkNApg1wFB7HgHt/Toman-Currency-Symbol--IRT-?node-id=0-1

## Direct HTML / CSS Embed (from `toman.kehiy.net`)

### Option 1 — CSS Stylesheet (Recommended, inherits `currentColor`)

```html
<link rel="stylesheet" href="https://toman.kehiy.net/toman.css">

<span>250,000 <i class="toman-icon" aria-label="Toman"></i></span>
<span>250,000 <i class="toman-short" aria-label="Toman"></i></span>
<span>0.0425 <i class="bit-symbol" aria-label="Bitcoin"></i></span>
```

### Option 2 — Custom HTML Elements

```html
<script src="https://toman.kehiy.net/embed.js" defer></script>

<span>250,000 <toman-symbol></toman-symbol></span>
<span>250,000 <toman-short></toman-short></span>
<span>0.0425 <bit-symbol></bit-symbol></span>
```

### Option 3 — Direct SVG URLs

- `https://toman.kehiy.net/assets/toman-black.svg` / `toman-white.svg` / `toman.svg`
- `https://toman.kehiy.net/assets/toman-short-black.svg` / `toman-short-white.svg` / `toman-short.svg`
- `https://toman.kehiy.net/assets/bit-black.svg` / `bit-white.svg` / `bit.svg`

## Assets

- `assets/toman*.svg` & `toman-{64,256,512}.png` — Full **تومان** symbol
- `assets/toman-short*.svg` & `toman-short-{64,256,512}.png` — Compact **ت** symbol
- `assets/bit*.svg` & `bit-{64,256,512}.png` — **بیت** (Bitcoin) symbol
- `assets/toman-symbol-pack.zip` — Complete SVG + PNG download bundle

## License

MIT License — Copyright (c) 2026 Kayhan Sepanta. See [LICENSE](LICENSE).
