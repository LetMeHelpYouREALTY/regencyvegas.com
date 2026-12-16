"use client";

import { useState } from "react";
import { CALENDLY_EVENTS } from "@/lib/calendly";
import CalendlyEmbed from "@/components/widgets/CalendlyEmbed";
import LazyWhenVisible from "@/components/ui/LazyWhenVisible";
import { AGENT } from "@/lib/constants";

/**
 * One inline Calendly instance with tabs — avoids loading booking.js + Stripe × N on a single page.
 */
export default function CalendlyTabbedHub({
  items,
  sectionId = "schedule-dr-jan-duffy",
  heading = "Schedule with Dr. Jan Duffy",
  HeadingTag = "h2",
}) {
  const resolved = items
    .map(({ eventKey, utmContent }) => {
      const event = CALENDLY_EVENTS[eventKey];
      if (!event) return null;
      return { eventKey, utmContent, event };
    })
    .filter(Boolean);

  const [activeIndex, setActiveIndex] = useState(0);

  if (resolved.length === 0) return null;

  const active = resolved[activeIndex] ?? resolved[0];

  return (
    <section
      className="border-t border-stone-800 bg-luxury-900/50 py-12 md:py-16"
      aria-labelledby={sectionId}
    >
      <div className="mx-auto max-w-5xl px-4">
        <HeadingTag id={sectionId} className="mb-2 font-playfair text-2xl text-white md:text-3xl">
          {heading}
        </HeadingTag>
        <p className="mb-6 text-base text-gray-200 md:text-lg">
          Pick the appointment that matches your goal — one calendar loads below so the page stays
          fast on mobile. {AGENT.name}, Berkshire Hathaway HomeServices Nevada Properties.
        </p>

        <div
          className="mb-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap"
          role="tablist"
          aria-label="Calendly appointment types"
        >
          {resolved.map((item, index) => {
            const selected = index === activeIndex;
            return (
              <button
                key={item.utmContent}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`calendly-panel-${item.utmContent}`}
                id={`calendly-tab-${item.utmContent}`}
                onClick={() => setActiveIndex(index)}
                className={`rounded-lg border px-4 py-3 text-left text-sm transition ${
                  selected
                    ? "border-amber-500 bg-amber-500/15 text-white"
                    : "border-stone-600 bg-luxury-900 text-gray-200 hover:border-amber-500/50"
                }`}
              >
                <span className="block font-semibold">{item.event.title}</span>
                <span className="block text-xs text-amber-200/90">{item.event.durationLabel}</span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`calendly-panel-${active.utmContent}`}
          aria-labelledby={`calendly-tab-${active.utmContent}`}
        >
          <h3 className="mb-1 font-playfair text-xl text-white">{active.event.title}</h3>
          <p className="mb-2 text-sm font-medium uppercase tracking-wide text-amber-200">
            {active.event.durationLabel} · {AGENT.name}
          </p>
          <p className="mb-6 text-base text-gray-200">{active.event.description}</p>

          <LazyWhenVisible minHeight={700} rootMargin="200px 0px">
            <CalendlyEmbed
              key={active.utmContent}
              eventKey={active.eventKey}
              utmContent={active.utmContent}
            />
          </LazyWhenVisible>
        </div>
      </div>
    </section>
  );
}