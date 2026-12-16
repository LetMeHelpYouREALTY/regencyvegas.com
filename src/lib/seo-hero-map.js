import { PAGE_SEO } from "./seo";

/** Maps LuxuryInteriorPage heroKey → PAGE_SEO entry for metadata + JSON-LD. */
const HERO_TO_PAGE_SEO = {
  about: PAGE_SEO.about,
  amenities: PAGE_SEO.amenities,
  blog: PAGE_SEO.blog,
  buyingGuide: PAGE_SEO.buyingGuide,
  compare: PAGE_SEO.compare,
  contact: PAGE_SEO.contact,
  exploreLasVegas: PAGE_SEO.exploreLasVegas,
  faq: PAGE_SEO.faq,
  floorPlans: PAGE_SEO.floorPlans,
  hoaFees: PAGE_SEO.hoaFees,
  homesForSale: PAGE_SEO.homesForSale,
  lifestyle: PAGE_SEO.lifestyle,
  location: PAGE_SEO.location,
  marketReport: PAGE_SEO.marketReport,
  nearbyAmenities: PAGE_SEO.nearbyAmenities,
  palisades: PAGE_SEO.palisades,
  photos: PAGE_SEO.photos,
  pinnacle: PAGE_SEO.pinnacle,
  recentlySold: PAGE_SEO.recentlySold,
  selling: PAGE_SEO.selling,
  summit: PAGE_SEO.summit,
  virtualTours: PAGE_SEO.virtualTours,
};

export function getPageSeoForHero(heroKey) {
  return HERO_TO_PAGE_SEO[heroKey] ?? null;
}