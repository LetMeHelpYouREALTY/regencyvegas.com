"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { calendlyUrl } from "@/lib/calendly";
import { ensureCalendlyReady } from "@/lib/calendly-client";
import { labelIframesIn } from "@/lib/labeled-iframes";
import { CALENDLY_EVENTS } from "@/lib/calendly";

function bindCalendlyResize(parentId, minHeight) {
  const onMessage = (event) => {
    if (event.origin !== "https://calendly.com") return;
    const data = event.data;
    if (!data || typeof data !== "object") return;

    const parent = document.getElementById(parentId);
    if (!parent) return;
    const iframe = parent.querySelector("iframe");
    if (!iframe || event.source !== iframe.contentWindow) return;

    if (data.event === "calendly.page_height" && data.payload?.height) {
      const host = parent.closest(".calendly-regency-host");
      const next = Math.max(minHeight, Number(data.payload.height));
      if (host instanceof HTMLElement) {
        host.style.height = `${next}px`;
        host.style.minHeight = `${next}px`;
      }
    }
  };

  window.addEventListener("message", onMessage);
  return () => window.removeEventListener("message", onMessage);
}

export default function CalendlyEmbed({
  eventKey,
  utmContent,
  minHeight = 700,
  className = "",
}) {
  const url = calendlyUrl(eventKey, utmContent);
  const parentId = `calendly-inline-${utmContent}`;
  const hostRef = useRef(null);
  const iframeTitle = CALENDLY_EVENTS[eventKey]?.title ?? "Schedule with Dr. Jan Duffy";
  const [status, setStatus] = useState("loading"); // loading | ready | error

  useEffect(() => {
    let cancelled = false;
    let removeResizeListener = () => {};
    let removeIframeLabels = () => {};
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
        removeResizeListener = bindCalendlyResize(parentId, minHeight);
        removeIframeLabels = labelIframesIn(parent, iframeTitle) ?? (() => {});

        const markReady = () => {
          if (!cancelled) setStatus("ready");
        };

        if (parent.querySelector("iframe")) {
          markReady();
        } else {
          const observer = new MutationObserver(() => {
            if (parent.querySelector("iframe")) {
              markReady();
              observer.disconnect();
            }
          });
          observer.observe(parent, { childList: true, subtree: true });
          setTimeout(() => {
            observer.disconnect();
            markReady();
          }, 8000);
        }
      } catch {
        setStatus("error");
      }
    });

    return () => {
      cancelled = true;
      removeResizeListener();
      removeIframeLabels();
    };
  }, [url, parentId, utmContent, minHeight, iframeTitle]);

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
    <div
      ref={hostRef}
      className="calendly-regency-host relative w-full rounded-xl border border-stone-700 bg-white shadow-sm"
      style={{ height: `${minHeight}px`, minHeight: `${minHeight}px` }}
    >
      {status === "loading" && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-xl bg-luxury-900">
          <div className="relative mb-4 h-10 w-10">
            <div className="absolute inset-0 rounded-full border-4 border-stone-700" />
            <div className="absolute inset-0 animate-spin rounded-full border-4 border-amber-500 border-t-transparent" />
          </div>
          <p className="text-sm text-gray-200">Loading scheduler…</p>
        </div>
      )}
      <div id={parentId} className={`calendly-regency-mount h-full w-full ${className}`} />
    </div>
  );
}