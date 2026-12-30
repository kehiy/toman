(() => {
  "use strict";

  const SYMBOL_PATHS = {
    full: "M24.25 40.24 32.95 32.71 32.95 43.3 24.25 47.06Z M24.25 50.35 32.95 46.47 32.95 54.18 79.42 43.03 75.4 53.88 32.95 64.07 32.95 74.89 38.13 73.65 38.13 66.35 52.01 63.02 52.01 79.96 24.25 86.62 24.25 66.16 8.0 70.05 12.01 59.21 24.25 56.27Z M43.07 75.87 47.3 74.86 47.3 69.56 43.07 70.58Z M83.42 42.07 120.0 33.29 115.99 44.14 79.4 52.92Z M54.6 62.4 70.83 58.5 70.83 66.15 120.0 54.35 116.08 64.94 70.83 75.8 70.83 89.64 63.54 95.29 63.54 77.19 54.6 79.34Z M59.42 72.37 63.54 71.38 63.54 66.56 59.42 67.55Z",
    short: "M50.15 40.38 67.4 36.24 61.47 51.85 44.22 55.99Z M74.3 34.59 91.55 30.45 85.62 46.05 68.37 50.19Z M18.33 75.62 118.0 51.7 109.67 73.63 10.0 97.55Z",
    bit: "M47.58 32.97 90.77 23.62 84.29 37.42 41.1 46.77Z M20.18 63.78 118.0 42.6 107.82 64.26 10.0 85.44Z M43.83 90.68 66.78 85.71 60.34 99.41 37.39 104.38Z M72.1 84.47 87.28 81.18 80.8 94.98 65.62 98.27Z"
  };

  const SVG_SOURCE_IDS = {
    full: "toman-svg-source",
    short: "toman-short-svg-source",
    bit: "bit-svg-source"
  };

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }

  function flashButton(btn) {
    const original = btn.dataset.originalLabel || btn.textContent;
    btn.dataset.originalLabel = original;
    const copiedLabel = btn.getAttribute("data-copied-label") || "Copied!";
    btn.textContent = copiedLabel;
    window.clearTimeout(Number(btn.dataset.timerId || 0));
    btn.dataset.timerId = String(
      window.setTimeout(() => {
        btn.textContent = original;
      }, 1800)
    );
  }

  function initCopySvg() {
    document.querySelectorAll("[data-copy-svg]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const key = btn.getAttribute("data-copy-svg") || "full";
        const sourceId = SVG_SOURCE_IDS[key] || "toman-svg-source";
        const source = document.getElementById(sourceId) || document.getElementById("toman-svg-source");
        if (!source) return;
        const markup = source.textContent.trim();
        try {
          await copyText(markup);
          flashButton(btn);
        } catch (err) {
          console.error("Failed to copy SVG", err);
        }
      });
    });
  }

  function initPlayground() {
    const stage = document.querySelector("[data-playground-stage]");
    if (!stage) return;

    const themeButtons = document.querySelectorAll("[data-theme-toggle]");
    themeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextSurface = btn.getAttribute("data-theme-toggle");
        if (!nextSurface) return;
        stage.setAttribute("data-surface", nextSurface);
        themeButtons.forEach((b) => {
          const active = b === btn;
          b.setAttribute("aria-pressed", String(active));
          b.classList.toggle("btn-primary", active);
          b.classList.toggle("btn-ghost", !active);
        });
      });
    });

    const symbolButtons = document.querySelectorAll("[data-symbol-select]");
    const stagePaths = stage.querySelectorAll("svg path");
    symbolButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-symbol-select");
        const d = key && SYMBOL_PATHS[key];
        if (!d) return;
        stagePaths.forEach((p) => p.setAttribute("d", d));
        symbolButtons.forEach((b) => {
          const active = b === btn;
          b.setAttribute("aria-pressed", String(active));
          b.classList.toggle("btn-primary", active);
          b.classList.toggle("btn-ghost", !active);
        });
      });
    });

    const range = document.querySelector("[data-size-range]");
    const sizeOut = document.querySelector("[data-size-output]");
    if (range) {
      const updateSize = () => {
        const px = `${range.value}px`;
        stage.style.setProperty("--preview-size", px);
        if (sizeOut) sizeOut.textContent = px;
      };
      range.addEventListener("input", updateSize);
      updateSize();
    }

    const priceInput = document.querySelector("[data-price-input]");
    const priceOutputs = document.querySelectorAll("[data-price-output]");
    if (priceInput && priceOutputs.length > 0) {
      const updatePrice = () => {
        const val = priceInput.value.trim() || priceInput.getAttribute("placeholder") || "250,000";
        priceOutputs.forEach((el) => {
          el.textContent = val;
        });
      };
      priceInput.addEventListener("input", updatePrice);
      updatePrice();
    }
  }

  function initCodeTabs() {
    const container = document.querySelector(".code-tabs");
    if (!container) return;

    const tabs = Array.from(container.querySelectorAll("[data-tab-btn]"));
    const panels = Array.from(container.querySelectorAll("[data-tab-panel]"));
    const copyBtn = container.querySelector("[data-copy-code]");

    function activateTab(key) {
      tabs.forEach((t) => {
        const selected = t.getAttribute("data-tab-btn") === key;
        t.setAttribute("aria-selected", String(selected));
        t.setAttribute("tabindex", selected ? "0" : "-1");
      });
      panels.forEach((p) => {
        const match = p.getAttribute("data-tab-panel") === key;
        p.hidden = !match;
      });
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => {
        activateTab(tab.getAttribute("data-tab-btn"));
      });
      tab.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        const dir = document.documentElement.dir === "rtl" ? -1 : 1;
        const delta = e.key === "ArrowRight" ? dir : -dir;
        const next = tabs[(idx + delta + tabs.length) % tabs.length];
        next.focus();
        activateTab(next.getAttribute("data-tab-btn"));
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const activePanel = panels.find((p) => !p.hidden);
        const codeEl = activePanel ? activePanel.querySelector("code") : null;
        if (!codeEl) return;
        try {
          await copyText(codeEl.textContent);
          flashButton(copyBtn);
        } catch (err) {
          console.error("Failed to copy code", err);
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initCopySvg();
    initPlayground();
    initCodeTabs();
  });
})();
