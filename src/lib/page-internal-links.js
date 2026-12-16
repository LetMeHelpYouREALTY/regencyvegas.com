/**
 * Internal backlink strategy — pillar pages, collection cluster, buyer/seller funnels.
 * Localized anchor text for SEO; rendered on every interior page + home/contact.
 */

const PILLAR = {
  home: { href: "/", label: "Regency at Summerlin home" },
  listings: { href: "/homes-for-sale", label: "Luxury homes for sale in Regency" },
  floorPlans: { href: "/floor-plans", label: "All Regency floor plans" },
  buying: { href: "/buying-guide", label: "Regency buying guide" },
  selling: { href: "/selling", label: "Sell your Regency home" },
  market: { href: "/market-report", label: "Regency market report" },
  contact: { href: "/contact", label: "Contact Dr. Jan Duffy" },
  faq: { href: "/faq", label: "Regency FAQ" },
};

const COLLECTIONS = {
  summit: { href: "/summit-collection", label: "Summit Collection floor plans" },
  palisades: { href: "/palisades-collection", label: "Palisades Collection homes" },
  pinnacle: { href: "/pinnacle-collection", label: "Pinnacle Collection luxury plans" },
};

const COMMUNITY = {
  amenities: { href: "/amenities", label: "Regency clubhouse & amenities" },
  lifestyle: { href: "/lifestyle", label: "55+ lifestyle at Regency" },
  hoa: { href: "/hoa-fees", label: "Regency HOA fees explained" },
  location: { href: "/location", label: "Regency location in Summerlin" },
  nearby: { href: "/nearby-amenities", label: "Shopping & dining near Regency" },
  photos: { href: "/photos", label: "Regency community photos" },
  tours: { href: "/virtual-tours", label: "Virtual tours of Regency homes" },
  sold: { href: "/recently-sold", label: "Recently sold Regency homes" },
  compare: { href: "/compare-55-communities", label: "Compare Las Vegas 55+ communities" },
};

/** @type {Record<string, { back?: { href: string; label: string }; related: { href: string; label: string }[] }>} */
export const PAGE_INTERNAL_LINKS = {
  home: {
    related: [
      PILLAR.listings,
      PILLAR.floorPlans,
      PILLAR.buying,
      COLLECTIONS.pinnacle,
      COMMUNITY.amenities,
      COMMUNITY.hoa,
      PILLAR.contact,
    ],
  },
  homesForSale: {
    back: PILLAR.home,
    related: [
      COLLECTIONS.summit,
      COLLECTIONS.palisades,
      COLLECTIONS.pinnacle,
      PILLAR.buying,
      COMMUNITY.sold,
      PILLAR.market,
      PILLAR.contact,
    ],
  },
  recentlySold: {
    back: PILLAR.listings,
    related: [
      PILLAR.market,
      PILLAR.selling,
      PILLAR.floorPlans,
      COMMUNITY.hoa,
      PILLAR.contact,
    ],
  },
  summit: {
    back: PILLAR.floorPlans,
    related: [
      COLLECTIONS.palisades,
      COLLECTIONS.pinnacle,
      PILLAR.listings,
      PILLAR.buying,
      COMMUNITY.amenities,
      PILLAR.contact,
    ],
  },
  palisades: {
    back: PILLAR.floorPlans,
    related: [
      COLLECTIONS.summit,
      COLLECTIONS.pinnacle,
      PILLAR.listings,
      COMMUNITY.lifestyle,
      PILLAR.buying,
      PILLAR.contact,
    ],
  },
  pinnacle: {
    back: PILLAR.floorPlans,
    related: [
      COLLECTIONS.summit,
      COLLECTIONS.palisades,
      PILLAR.listings,
      COMMUNITY.photos,
      PILLAR.selling,
      PILLAR.contact,
    ],
  },
  floorPlans: {
    back: PILLAR.home,
    related: [
      COLLECTIONS.summit,
      COLLECTIONS.palisades,
      COLLECTIONS.pinnacle,
      PILLAR.listings,
      PILLAR.buying,
      COMMUNITY.hoa,
    ],
  },
  amenities: {
    back: PILLAR.home,
    related: [
      COMMUNITY.lifestyle,
      COMMUNITY.hoa,
      PILLAR.listings,
      COMMUNITY.location,
      PILLAR.faq,
    ],
  },
  lifestyle: {
    back: COMMUNITY.amenities,
    related: [
      COMMUNITY.amenities,
      PILLAR.listings,
      COMMUNITY.compare,
      PILLAR.buying,
      PILLAR.contact,
    ],
  },
  hoaFees: {
    back: PILLAR.home,
    related: [
      COMMUNITY.amenities,
      PILLAR.buying,
      PILLAR.listings,
      COMMUNITY.location,
      PILLAR.faq,
    ],
  },
  location: {
    back: PILLAR.home,
    related: [
      COMMUNITY.nearby,
      PILLAR.listings,
      COMMUNITY.amenities,
      COMMUNITY.compare,
      PILLAR.contact,
    ],
  },
  nearbyAmenities: {
    back: COMMUNITY.location,
    related: [
      COMMUNITY.location,
      PILLAR.listings,
      COMMUNITY.lifestyle,
      PILLAR.buying,
    ],
  },
  buyingGuide: {
    back: PILLAR.listings,
    related: [
      PILLAR.floorPlans,
      COMMUNITY.hoa,
      COMMUNITY.compare,
      COMMUNITY.tours,
      PILLAR.faq,
      PILLAR.contact,
    ],
  },
  selling: {
    back: PILLAR.home,
    related: [
      COMMUNITY.sold,
      PILLAR.market,
      COMMUNITY.photos,
      COMMUNITY.hoa,
      PILLAR.contact,
    ],
  },
  marketReport: {
    back: PILLAR.listings,
    related: [
      COMMUNITY.sold,
      PILLAR.selling,
      PILLAR.floorPlans,
      PILLAR.contact,
    ],
  },
  compare: {
    back: PILLAR.buying,
    related: [
      PILLAR.listings,
      COMMUNITY.lifestyle,
      COMMUNITY.hoa,
      PILLAR.faq,
      PILLAR.contact,
    ],
  },
  faq: {
    back: PILLAR.home,
    related: [
      PILLAR.buying,
      PILLAR.selling,
      COMMUNITY.hoa,
      PILLAR.listings,
      PILLAR.contact,
    ],
  },
  about: {
    back: PILLAR.home,
    related: [
      PILLAR.listings,
      PILLAR.buying,
      PILLAR.selling,
      COMMUNITY.compare,
      PILLAR.contact,
    ],
  },
  contact: {
    back: PILLAR.home,
    related: [
      PILLAR.listings,
      PILLAR.buying,
      PILLAR.selling,
      COMMUNITY.tours,
      PILLAR.faq,
    ],
  },
  blog: {
    back: PILLAR.home,
    related: [
      PILLAR.market,
      PILLAR.listings,
      PILLAR.buying,
      PILLAR.contact,
    ],
  },
  photos: {
    back: PILLAR.home,
    related: [
      COMMUNITY.amenities,
      COMMUNITY.tours,
      PILLAR.listings,
      COLLECTIONS.pinnacle,
    ],
  },
  virtualTours: {
    back: PILLAR.listings,
    related: [
      PILLAR.buying,
      COMMUNITY.photos,
      PILLAR.contact,
      COLLECTIONS.palisades,
    ],
  },
  exploreLasVegas: {
    back: PILLAR.home,
    related: [
      COMMUNITY.location,
      PILLAR.listings,
      COMMUNITY.nearby,
      PILLAR.contact,
    ],
  },
};