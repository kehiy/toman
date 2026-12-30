(() => {
  "use strict";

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
    const source = document.getElementById("toman-svg-source");
    document.querySelectorAll("[data-copy-svg]").forEach((btn) => {
      btn.addEventListener("click", async () => {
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
