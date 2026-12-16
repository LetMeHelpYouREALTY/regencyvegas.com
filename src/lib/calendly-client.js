/** Single Calendly widget.js load for all inline embeds on the page. */
let calendlyLoadPromise = null;

export function ensureCalendlyReady() {
  if (typeof window === "undefined") {
    return Promise.resolve(false);
  }
  if (window.Calendly?.initInlineWidget) {
    return Promise.resolve(true);
  }
  if (calendlyLoadPromise) {
    return calendlyLoadPromise;
  }

  calendlyLoadPromise = new Promise((resolve) => {
    const existing = document.querySelector('script[data-calendly-widget="true"]');
    if (existing) {
      existing.addEventListener("load", () => resolve(Boolean(window.Calendly?.initInlineWidget)));
      return;
    }

    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    script.dataset.calendlyWidget = "true";
    script.onload = () => resolve(Boolean(window.Calendly?.initInlineWidget));
    script.onerror = () => resolve(false);
    document.head.appendChild(script);
  });

  return calendlyLoadPromise;
}
