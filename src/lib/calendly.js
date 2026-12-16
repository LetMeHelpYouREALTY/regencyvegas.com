/** Calendly event slugs for regencyvegas.com — use embed + UTM on every CTA. */
export const CALENDLY_EVENTS = {
  showing: {
    slug: "showing",
    title: "Schedule a Regency Home Showing",
    description:
      "Tour a resale home in Regency at Summerlin with Dr. Jan Duffy — comps reviewed before you arrive.",
    durationLabel: "30 min · in person",
  },
  listingConsultation: {
    slug: "listing-consultation",
    title: "Regency Listing Consultation",
    description:
      "Subdivision-level pricing, showing activity, and a clear go-to-market plan for your Regency home.",
    durationLabel: "30 min",
  },
  buyerConsultation: {
    slug: "buyer-consultation-30-min",
    title: "Regency Buyer Consultation",
    description:
      "Phone or video call on budget, timing, and which Regency collection fits your lifestyle goals.",
    durationLabel: "30 min",
  },
  marketCall: {
    slug: "15min",
    title: "Free Regency Market Strategy Call",
    description:
      "15-minute micro-market update for Regency at Summerlin — inventory, recent sales, and timing.",
    durationLabel: "15 min",
  },
};

const BASE = "https://calendly.com/drjanduffy";
const UTM = "utm_source=regencyvegas.com&utm_medium=website";

export function calendlyUrl(eventKey, content) {
  const event = CALENDLY_EVENTS[eventKey];
  if (!event) return `${BASE}/showing?${UTM}`;
  const contentParam = content ? `&utm_content=${encodeURIComponent(content)}` : "";
  return `${BASE}/${event.slug}?${UTM}${contentParam}`;
}

/** Buyer tour pages, listings, collections, virtual tours */
export const CALENDLY_BUYER_TOUR = "showing";

/** Selling, market report (seller angle) */
export const CALENDLY_SELLER = "listingConsultation";

/** Guides, FAQ, compare, about — early-stage buyers */
export const CALENDLY_BUYER_ADVICE = "buyerConsultation";

/** Market data, HOA, location — quick strategy */
export const CALENDLY_MARKET = "marketCall";