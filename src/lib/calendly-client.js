/** Single Calendly widget.js + CSS load for all inline embeds on the page. */
let calendlyLoadPromise = null;

function injectCalendlyCss() {
  if (document.querySelector('link[data-calendly-css="true"]')) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "https://assets.calendly.com/assets/external/widget.css";
  link.dataset.calendlyCss = "true";
  document.head.appendChild(link);
}

function loadCalendlyScript() {
  injectCalendlyCss();

  const existing = document.querySelector('script[data-calendly-widget="true"]');
  if (existing) {
    return new Promise((resolve) => {
      if (window.Calendly?.initInlineWidget) {
        resolve(true);
        return;
      }
      existing.addEventListener(
        "load",
        () => resolve(Boolean(window.Calendly?.initInlineWidget)),
        { once: true }
      );
      existing.addEventListener("error", () => resolve(false), { once: true });
    });
  }

  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    script.dataset.calendlyWidget = "true";
    script.onload = () => resolve(Boolean(window.Calendly?.initInlineWidget));
    script.onerror = () => {
      calendlyLoadPromise = null;
      resolve(false);
    };
    document.head.appendChild(script);
  });
}

export function ensureCalendlyReady() {
  if (typeof window === "undefined") {
    return Promise.resolve(false);
  }
  if (window.Calendly?.initInlineWidget) {
    injectCalendlyCss();
    return Promise.resolve(true);
  }
  if (!calendlyLoadPromise) {
    calendlyLoadPromise = loadCalendlyScript();
  }
  return calendlyLoadPromise;
}