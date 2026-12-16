import { AGENT, BUSINESS, COMMUNITY, PHONE, SITE_URL } from "./constants";

export const AGENT_SCHEMA_ID = `${SITE_URL}/#realestate-agent`;

const openingHoursSpecification = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: "Monday",
    opens: BUSINESS.hours.monday.open,
    closes: BUSINESS.hours.monday.close,
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: "Tuesday",
    opens: BUSINESS.hours.tuesday.open,
    closes: BUSINESS.hours.tuesday.close,
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: "Wednesday",
    opens: BUSINESS.hours.wednesday.open,
    closes: BUSINESS.hours.wednesday.close,
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: "Thursday",
    opens: BUSINESS.hours.thursday.open,
    closes: BUSINESS.hours.thursday.close,
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: "Friday",
    opens: BUSINESS.hours.friday.open,
    closes: BUSINESS.hours.friday.close,
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: "Saturday",
    opens: BUSINESS.hours.saturday.open,
    closes: BUSINESS.hours.saturday.close,
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: "Sunday",
    opens: BUSINESS.hours.sunday.open,
    closes: BUSINESS.hours.sunday.close,
  },
];

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#localbusiness`,
  name: `${AGENT.name} — ${COMMUNITY.name} Real Estate`,
  image: `${SITE_URL}/images/hero-mountain.jpg`,
  telephone: PHONE.marketing,
  email: AGENT.email,
  url: SITE_URL,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.streetAddress,
    addressLocality: BUSINESS.city,
    addressRegion: BUSINESS.state,
    postalCode: BUSINESS.zipCode,
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "36.066444",
    longitude: "-115.313180",
  },
  openingHoursSpecification,
  priceRange: `$${(COMMUNITY.price.min / 1000).toFixed(0)}K–$${(
    COMMUNITY.price.max / 1000000
  ).toFixed(1)}M`,
};

export const agentSchema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": AGENT_SCHEMA_ID,
  name: AGENT.name,
  description: `Luxury Las Vegas REALTOR® and ${COMMUNITY.name} specialist helping buyers find guard-gated Toll Brothers resale homes and sellers maximize equity in The Cliffs, Summerlin.`,
  telephone: PHONE.marketing,
  email: AGENT.email,
  url: SITE_URL,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.streetAddress,
    addressLocality: BUSINESS.city,
    addressRegion: BUSINESS.state,
    postalCode: BUSINESS.zipCode,
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "36.066444",
    longitude: "-115.313180",
  },
  areaServed: {
    "@type": "Place",
    name: "Summerlin, Las Vegas, Nevada",
  },
  priceRange: `$${(COMMUNITY.price.min / 1000).toFixed(0)}K - $${(
    COMMUNITY.price.max / 1000000
  ).toFixed(1)}M+`,
  memberOf: {
    "@type": "Organization",
    name: AGENT.brokerage,
  },
  openingHoursSpecification,
  sameAs: [
    "https://drjanduffy.com",
    "https://lasvegashomeexpert.com",
    "https://summerlinwestrealestate.com",
    "https://lasvegas55plushomes.com",
    "https://suncitysummerlinhomesforsale.com",
    "https://heritagestonebridge.com",
    "https://reverencesummerlinhomes.com",
    "https://drjanduffyreviews.com",
    "https://askdrjanduffy.com",
  ],
  parentOrganization: {
    "@type": "Organization",
    name: AGENT.brokerage,
  },
  knowsAbout: [
    COMMUNITY.name,
    "Toll Brothers resale homes",
    "Summerlin 55+ communities",
    "Regency HOA and amenities",
  ],
};

export const reviewSchema =
  BUSINESS.reviews.count > 0
    ? {
        "@context": "https://schema.org",
        "@type": "Review",
        itemReviewed: {
          "@id": AGENT_SCHEMA_ID,
        },
        author: {
          "@type": "Organization",
          name: "Google Reviews",
        },
        reviewRating: {
          "@type": "Rating",
          ratingValue: BUSINESS.reviews.rating.toString(),
          bestRating: "5",
          worstRating: "1",
        },
      }
    : null;

export function generateFAQSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function generateBreadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function generateFloorPlanSchema(plan) {
  const base = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${plan.name} - ${COMMUNITY.name}`,
    description: plan.description,
    brand: {
      "@type": "Brand",
      name: "Toll Brothers",
    },
  };
  if (plan.priceMin && plan.priceMax) {
    return {
      ...base,
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "USD",
        lowPrice: plan.priceMin,
        highPrice: plan.priceMax,
        offerCount: plan.available || "Multiple",
      },
    };
  }
  return base;
}
