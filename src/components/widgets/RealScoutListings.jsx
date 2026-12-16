"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AGENT, COMMUNITY, PHONE } from "@/lib/constants";
import TrackedPhoneLink from "@/components/ui/TrackedPhoneLink";
import { ensureRealScoutOfficeListings } from "@/lib/realscout-client";
import LazyWhenVisible from "@/components/ui/LazyWhenVisible";

function RealScoutListingsMounted({
  priceMin,
  priceMax,
  sortOrder,
  listingStatus,
  propertyTypes,
}) {
  const widgetRef = useRef(null);
  const instanceId = useId();
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let cancelled = false;

    ensureRealScoutOfficeListings()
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

  useEffect(() => {
    if (status !== "ready" || !widgetRef.current) return;

    const fixDisclaimerText = () => {
      const widget = widgetRef.current;
      if (!widget) return;
      const root = widget.shadowRoot || widget;
      const allElements = root.querySelectorAll ? root.querySelectorAll("*") : [];
      allElements.forEach((el) => {
        const text = el.textContent || "";
        if (
          text.includes("GLVAR") ||
          text.includes("Greater Las Vegas Association") ||
          text.includes("Information Deemed Reliable")
        ) {
          const computedStyle = window.getComputedStyle(el);
          const color = computedStyle.color;
          if (
            color === "rgb(255, 255, 255)" ||
            color.includes("255, 255, 255") ||
            el.style.color === "white" ||
            el.style.color === "#fff"
          ) {
            el.style.color = "#4b5563";
            el.style.fontSize = "0.75rem";
          }
        }
      });
    };

    const widget = widgetRef.current;
    const root = widget.shadowRoot || widget;
    const observer = new MutationObserver(fixDisclaimerText);
    observer.observe(root, { childList: true, subtree: true, characterData: true });
    const timer1 = setTimeout(fixDisclaimerText, 500);
    const timer2 = setTimeout(fixDisclaimerText, 2000);

    return () => {
      observer.disconnect();
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [status]);

  return (
    <>
      {status === "loading" && (
        <div className="flex flex-col items-center justify-center py-16 text-gray-300">
          <div className="relative mb-4 h-12 w-12">
            <div className="absolute inset-0 rounded-full border-4 border-stone-700" />
            <div className="absolute inset-0 animate-spin rounded-full border-4 border-amber-500 border-t-transparent" />
          </div>
          <p className="text-base text-gray-200">Loading available Regency at Summerlin homes…</p>
        </div>
      )}

      {status === "error" && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-stone-700 bg-luxury-900 px-4 py-16 text-center">
          <p className="mb-4 text-base text-gray-200">
            We&apos;re having trouble loading live listings. Refresh the page or call for current
            Regency availability.
          </p>
          <TrackedPhoneLink
            phone={PHONE.marketing}
            location="listings_error"
            className="rounded-lg bg-amber-500 px-6 py-3 text-base font-semibold text-navy-900 transition hover:bg-amber-600"
          >
            Call {PHONE.marketing}
          </TrackedPhoneLink>
        </div>
      )}

      <div
        className={`realscout-widget-wrapper ${status === "ready" ? "" : "sr-only absolute h-0 overflow-hidden opacity-0"}`}
        aria-hidden={status !== "ready"}
      >
        <realscout-office-listings
          ref={(el) => {
            widgetRef.current = el;
          }}
          key={instanceId}
          agent-encoded-id={AGENT.realscoutId}
          sort-order={sortOrder}
          listing-status={listingStatus}
          property-types={propertyTypes}
          price-min={priceMin.toString()}
          price-max={priceMax.toString()}
        />
      </div>
    </>
  );
}

export default function RealScoutListings({
  priceMin = COMMUNITY.price.min,
  priceMax = COMMUNITY.price.max,
  sortOrder = "NEWEST",
  listingStatus = "For Sale",
  propertyTypes = ",SFR",
  className = "",
}) {
  return (
    <LazyWhenVisible
      className={`realscout-container relative min-h-[320px] w-full ${className}`}
      minHeight={320}
      rootMargin="400px 0px"
    >
      <RealScoutListingsMounted
        priceMin={priceMin}
        priceMax={priceMax}
        sortOrder={sortOrder}
        listingStatus={listingStatus}
        propertyTypes={propertyTypes}
      />
    </LazyWhenVisible>
  );
}