(() => {
  "use strict";

  const PATHS = {
    full: {
      label: "Toman",
      d: "M24.25 40.24 32.95 32.71 32.95 43.3 24.25 47.06Z M24.25 50.35 32.95 46.47 32.95 54.18 79.42 43.03 75.4 53.88 32.95 64.07 32.95 74.89 38.13 73.65 38.13 66.35 52.01 63.02 52.01 79.96 24.25 86.62 24.25 66.16 8.0 70.05 12.01 59.21 24.25 56.27Z M43.07 75.87 47.3 74.86 47.3 69.56 43.07 70.58Z M83.42 42.07 120.0 33.29 115.99 44.14 79.4 52.92Z M54.6 62.4 70.83 58.5 70.83 66.15 120.0 54.35 116.08 64.94 70.83 75.8 70.83 89.64 63.54 95.29 63.54 77.19 54.6 79.34Z M59.42 72.37 63.54 71.38 63.54 66.56 59.42 67.55Z"
    },
    short: {
      label: "Toman",
      d: "M50.15 40.38 67.4 36.24 61.47 51.85 44.22 55.99Z M74.3 34.59 91.55 30.45 85.62 46.05 68.37 50.19Z M18.33 75.62 118.0 51.7 109.67 73.63 10.0 97.55Z"
    },
    bit: {
      label: "Bitcoin",
      d: "M47.58 32.97 90.77 23.62 84.29 37.42 41.1 46.77Z M20.18 63.78 118.0 42.6 107.82 64.26 10.0 85.44Z M43.83 90.68 66.78 85.71 60.34 99.41 37.39 104.38Z M72.1 84.47 87.28 81.18 80.8 94.98 65.62 98.27Z"
    }
  };

  function defineSymbolElement(tagName, defaultVariant) {
    if (customElements.get(tagName)) return;
    customElements.define(
      tagName,
      class extends HTMLElement {
        static get observedAttributes() {
          return ["variant", "label", "size"];
        }
        connectedCallback() {
          this.render();
        }
        attributeChangedCallback() {
          this.render();
        }
        render() {
          const variant = this.getAttribute("variant") || defaultVariant;
          const spec = PATHS[variant] || PATHS[defaultVariant];
          const label = this.getAttribute("label") || spec.label;
          const size = this.getAttribute("size") || "1em";
          this.style.display = "inline-flex";
          this.style.alignItems = "center";
          this.style.verticalAlign = "-0.15em";
          this.style.lineHeight = "1";
          this.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="${size}" height="${size}" fill="none" role="img" aria-label="${label.replace(/"/g, "&quot;")}" style="display:block;fill:currentColor;"><path fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" d="${spec.d}"/></svg>`;
        }
      }
    );
  }

  defineSymbolElement("toman-symbol", "full");
  defineSymbolElement("toman-short", "short");
  defineSymbolElement("bit-symbol", "bit");
})();
