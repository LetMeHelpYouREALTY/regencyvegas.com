"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { calendlyUrl } from "@/lib/calendly";
import { ensureCalendlyReady } from "@/lib/calendly-client";

export default function CalendlyEmbed({
  eventKey,
  utmContent,
  minHeight = 700,
  className = "",
}) {
  const url = calendlyUrl(eventKey, utmContent);
  const parentId = `calendly-inline-${utmContent}`;
  const [status, setStatus] = useState("loading"); // loading | ready | error

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");

    ensureCalendlyReady().then((ready) => {
      if (cancelled) return;
      if (!ready) {
        setStatus("error");
        return;
      }
      const parent = document.getElementById(parentId);
      if (!parent) {
        setStatus("error");
        return;
      }
      parent.replaceChildren();
      try {
        window.Calendly.initInlineWidget({ url, parentElement: parent });
        setStatus("ready");
      } catch {
        setStatus("error");
      }
    });

    return () => {
      cancelled = true;
    };
  }, [url, parentId, utmContent]);

  if (status === "error") {
    return (
      <div
        className="flex flex-col items-center justify-center rounded-xl border border-stone-700 bg-luxury-900 px-4 py-12 text-center"
        style={{ minHeight: `${Math.min(minHeight, 320)}px` }}
      >
        <p className="mb-4 text-base text-gray-200">
          The calendar could not load here. Open scheduling in a new tab instead.
        </p>
        <Link
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-amber-500 px-6 py-3 text-sm font-semibold text-navy-900 hover:bg-amber-600"
        >
          Book on Calendly
        </Link>
      </div>
    );
  }

  return (
    <div className="relative w-full" style={{ minHeight: `${minHeight}px` }}>
      {status === "loading" && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-xl border border-stone-700 bg-luxury-900">
          <div className="relative mb-4 h-10 w-10">
            <div className="absolute inset-0 rounded-full border-4 border-stone-700" />
            <div className="absolute inset-0 animate-spin rounded-full border-4 border-amber-500 border-t-transparent" />
          </div>
          <p className="text-sm text-gray-200">Loading scheduler…</p>
        </div>
      )}
      <div
        id={parentId}
        className={`h-full w-full overflow-hidden rounded-xl border border-stone-700 bg-white ${className}`}
        style={{ minHeight: `${minHeight}px` }}
      />
    </div>
  );
}