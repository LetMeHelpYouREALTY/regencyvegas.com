const OFFICE_TAG = "realscout-office-listings";
const SEARCH_TAG = "realscout-simple-search";

function waitForCustomElement(tagName, timeoutMs = 15000) {
  if (typeof window === "undefined" || !window.customElements) {
    return Promise.reject(new Error("no customElements"));
  }
  if (window.customElements.get(tagName)) {
    return Promise.resolve();
  }
  return Promise.race([
    window.customElements.whenDefined(tagName),
    new Promise((_, reject) => {
      setTimeout(() => reject(new Error("timeout")), timeoutMs);
    }),
  ]);
}

export function ensureRealScoutOfficeListings() {
  return waitForCustomElement(OFFICE_TAG);
}

export function ensureRealScoutSimpleSearch() {
  return waitForCustomElement(SEARCH_TAG);
}