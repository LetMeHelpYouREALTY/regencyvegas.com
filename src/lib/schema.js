import { AGENT, BUSINESS, COMMUNITY, PHONE, SITE_URL } from "./constants";

export const AGENT_SCHEMA_ID = `${SITE_URL}/#realestate-agent`;
export const WEBSITE_SCHEMA_ID = `${SITE_URL}/#website`;
export const LOCAL_BUSINESS_SCHEMA_ID = `${SITE_URL}/#localbusiness`;

const regencyGeo = {
  "@type": "GeoCoordinates",
  latitude: "36.066444",
  longitude: "-115.313180",
};

const regencyPlace = {
  "@type": "Place",
  name: `${COMMUNITY.name}, Summerlin, Nevada`,
  address: {
    "@type": "PostalAddress",
    addressLocality: BUSINESS.city,
    addressRegion: BUSINESS.state,
    postalCode: COMMUNITY.zipCode,
    addressCountry: "US",
  },
  geo: regencyGeo,
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_SCHEMA_ID,
  name: `Regency at Summerlin by ${AGENT.name}`,
  url: SITE_URL,
  description: `Luxury Regency at Summerlin real estate — MLS listings, tours, and seller services in Summerlin, Las Vegas.`,
  publisher: { "@id": AGENT_SCHEMA_ID },
  about: [{ "@id": LOCAL_BUSINESS_SCHEMA_ID }, regencyPlace],
};

export function generateAeoFaqSchema(sections) {
  if (!sections?.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: sections.map((block) => ({
      "@type": "Question",
      name: block.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: [block.answer, block.body].filter(Boolean).join(" "),
      },
    })),
  };
}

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
  "@id": LOCAL_BUSINESS_SCHEMA_ID,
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
  geo: regencyGeo,
  areaServed: [regencyPlace, { "@type": "City", name: "Las Vegas", containedInPlace: { "@type": "State", name: "Nevada" } }],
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
  geo: regencyGeo,
  areaServed: regencyPlace,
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

export function generateWebPageSchema({ path, title, description }) {
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { "@id": WEBSITE_SCHEMA_ID },
    about: [{ "@id": AGENT_SCHEMA_ID }, { "@id": LOCAL_BUSINESS_SCHEMA_ID }, regencyPlace],
    spatialCoverage: regencyPlace,
    inLanguage: "en-US",
    publisher: { "@id": AGENT_SCHEMA_ID },
  };
}

export function generateFloorPlanSchema(plan) {
  const pageUrl = plan.url ? `${SITE_URL}${plan.url}` : `${SITE_URL}/homes-for-sale`;
  const imageUrl = plan.image?.startsWith("http")
    ? plan.image
    : `${SITE_URL}${plan.image || "/images/hero-mountain.jpg"}`;

  // A collection page lists several resale homes, so it is a RealEstateListing,
  // not a Product (Google: product snippets are for single products, and homes
  // are not a supported product category).
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    "@id": `${pageUrl}#listing`,
    name: `${plan.name} - ${COMMUNITY.name}`,
    description: plan.description,
    url: pageUrl,
    image: [imageUrl],
    about: {
      "@type": "SingleFamilyResidence",
      name: `${plan.name} homes by Toll Brothers`,
      containedInPlace: regencyPlace,
    },
    offers: {
      "@type": "Offer",
      businessFunction: "http://purl.org/goodrelations/v1#Sell",
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "USD",
        minPrice: plan.priceMin,
        maxPrice: plan.priceMax,
      },
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/homes-for-sale`,
      seller: { "@id": AGENT_SCHEMA_ID },
    },
  };
}
