"use client";

import { useEffect } from "react";
import { calendlyUrl } from "@/lib/calendly";

export default function CalendlyEmbed({
  eventKey,
  utmContent,
  minHeight = 700,
  className = "",
}) {
  const url = calendlyUrl(eventKey, utmContent);

  useEffect(() => {
    const head = document.head;
    const existing = document.querySelector('link[data-calendly="true"]');
    if (!existing) {
      const link = document.createElement("link");
      link.href = "https://assets.calendly.com/assets/external/widget.css";
      link.rel = "stylesheet";
      link.dataset.calendly = "true";
      head.appendChild(link);
    }

    const init = () => {
      const parent = document.getElementById(`calendly-inline-${utmContent}`);
      if (!parent || !window.Calendly?.initInlineWidget) return;
      parent.replaceChildren();
      window.Calendly.initInlineWidget({ url, parentElement: parent });
    };

    if (window.Calendly?.initInlineWidget) {
      init();
      return undefined;
    }

    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    script.onload = init;
    head.appendChild(script);

    return () => {
      script.onload = null;
    };
  }, [url, utmContent]);

  return (
    <div
      id={`calendly-inline-${utmContent}`}
      className={`w-full overflow-hidden rounded-xl border border-stone-700 bg-white ${className}`}
      style={{ minHeight: `${minHeight}px` }}
    />
  );
}