# Toman Currency Symbol (IRT) · نماد ارز تومان

<p align="center">
  <img src="assets/toman-black.svg" width="160" height="160" alt="Toman currency symbol">
</p>

An open-source, monochrome geometric symbol for the **Iranian Toman** (`1 Toman = 10 IRR`, commonly denoted as **IRT**), designed for Persian and international designers and developers.

- **Landing Page (FA):** https://kehiy.github.io/toman/
- **Landing Page (EN):** https://kehiy.github.io/toman/en/
- **Figma File:** https://www.figma.com/design/TPxtIjLdkNApg1wFB7HgHt/Toman-Currency-Symbol--IRT-?node-id=0-1

## Assets

- `assets/toman.svg` — Inline SVG using `fill="currentColor"` (`viewBox="0 0 128 128"`)
- `assets/toman-black.svg` — `#0A0A0A` monochrome mark for light backgrounds
- `assets/toman-white.svg` — `#FFFFFF` monochrome mark for dark backgrounds
- `assets/toman-64.png`, `assets/toman-256.png`, `assets/toman-512.png` — Transparent PNG exports
- `assets/toman-symbol-pack.zip` — Complete SVG + PNG download bundle

## Quick Usage (HTML & CSS)

```css
.toman-icon {
  display: inline-block;
  width: 1em;
  height: 1em;
  vertical-align: -0.15em;
  fill: currentColor;
  flex-shrink: 0;
}
```

```html
<span>250,000 <svg class="toman-icon" viewBox="0 0 128 128" aria-label="Toman">...</svg></span>
```

## License

MIT License — Copyright (c) 2026 Kayhan Sepanta. See [LICENSE](LICENSE).
