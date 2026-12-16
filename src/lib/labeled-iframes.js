/** Set accessible titles on third-party iframes after they mount. */
export function labelIframesIn(root, title) {
  if (!root || !title) return;
  const apply = () => {
    root.querySelectorAll("iframe:not([title])").forEach((frame) => {
      frame.setAttribute("title", title);
    });
  };
  apply();
  const observer = new MutationObserver(apply);
  observer.observe(root, { childList: true, subtree: true });
  return () => observer.disconnect();
}