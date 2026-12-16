"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AGENT } from "@/lib/constants";
import { ensureRealScoutSimpleSearch } from "@/lib/realscout-client";
import LazyWhenVisible from "@/components/ui/LazyWhenVisible";

function RealScoutSimpleSearchMounted({ className }) {
  const widgetRef = useRef(null);
  const instanceId = useId();
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let cancelled = false;
    ensureRealScoutSimpleSearch()
      .then(() => {
        if (!cancelled) setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className={`relative w-full ${className}`}>
      {status === "loading" && (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-stone-700 bg-luxury-black/90 px-6 py-10 text-base text-gray-200 shadow-soft">
          <div className="relative h-8 w-8">
            <div className="absolute inset-0 rounded-full border-2 border-stone-700" />
            <div className="absolute inset-0 animate-spin rounded-full border-2 border-amber-500 border-t-transparent" />
          </div>
          <p>Loading Regency at Summerlin home search…</p>
        </div>
      )}

      {status === "error" && (
        <div className="rounded-2xl border border-stone-700 bg-luxury-900 px-6 py-8 text-center text-base text-gray-200 shadow-soft">
          <p className="mb-2">We&apos;re having trouble loading the search widget right now.</p>
          <p>Please refresh or contact {AGENT.name} for a custom list of homes.</p>
        </div>
      )}

      <div
        className={`rounded-2xl border border-stone-700 bg-luxury-black px-4 py-6 shadow-soft md:px-6 md:py-8 ${
          status === "ready" ? "" : "sr-only absolute h-0 overflow-hidden opacity-0"
        }`}
        aria-hidden={status !== "ready"}
      >
        <realscout-simple-search
          ref={(el) => {
            widgetRef.current = el;
          }}
          key={instanceId}
          agent-encoded-id={AGENT.realscoutId}
        />
      </div>
    </div>
  );
}

export default function RealScoutSimpleSearch({ className = "" }) {
  return (
    <LazyWhenVisible minHeight={200} rootMargin="400px 0px">
      <RealScoutSimpleSearchMounted className={className} />
    </LazyWhenVisible>
  );
}