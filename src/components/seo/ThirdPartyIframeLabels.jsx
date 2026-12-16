"use client";

import { useEffect } from "react";

const TITLE_RULES = [
  { match: (frame) => frame.getAttribute("name") === "widgetCta", title: "Lead chat widget" },
  {
    match: (frame) => (frame.getAttribute("src") || "").includes("calendly.com"),
    title: "Schedule with Dr. Jan Duffy on Calendly",
  },
  {
    match: (frame) => (frame.getAttribute("src") || "").includes("google.com/maps"),
    title: "Map of Regency at Summerlin office",
  },
];

function titleForFrame(frame) {
  if (frame.getAttribute("title")) return null;
  for (const rule of TITLE_RULES) {
    if (rule.match(frame)) return rule.title;
  }
  return null;
}

function labelUntitledIframes() {
  document.querySelectorAll("iframe:not([title])").forEach((frame) => {
    const title = titleForFrame(frame);
    if (title) frame.setAttribute("title", title);
  });
}

/** Labels third-party iframes (FUB chat, etc.) for Lighthouse / screen readers. */
export default function ThirdPartyIframeLabels() {
  useEffect(() => {
    labelUntitledIframes();
    const observer = new MutationObserver(labelUntitledIframes);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return null;
}