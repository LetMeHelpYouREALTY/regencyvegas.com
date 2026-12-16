"use client";

import { useEffect } from "react";
import { calendlyUrl } from "@/lib/calendly";
import { ensureCalendlyReady } from "@/lib/calendly-client";

export default function CalendlyEmbed({
  eventKey,
  utmContent,
  minHeight = 700,
  className = "",
}) {
  const url = calendlyUrl(eventKey, utmContent);

  useEffect(() => {
    let cancelled = false;

    ensureCalendlyReady().then((ready) => {
      if (cancelled || !ready) return;
      const parent = document.getElementById(`calendly-inline-${utmContent}`);
      if (!parent) return;
      parent.replaceChildren();
      window.Calendly.initInlineWidget({ url, parentElement: parent });
    });

    return () => {
      cancelled = true;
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