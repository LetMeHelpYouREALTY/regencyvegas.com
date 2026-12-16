import { AGENT, COMMUNITY, PHONE, BUSINESS } from "./constants";

/** AEO: question-style H2 + 120–150 char answer capsule per section (server-rendered). */
export const PAGE_AEO_SECTIONS = {
  home: [
    {
      id: "who-helps-regency",
      question: "Who is the best realtor for Regency at Summerlin?",
      answer: `${AGENT.name} specializes in luxury Toll Brothers resales in ${COMMUNITY.name} (${COMMUNITY.zipCode}) with live MLS search and private tours.`,
      body: `Guard-gated 55+ living in The Cliffs, Summerlin — Dr. Jan Duffy represents buyers and sellers with subdivision-level pricing, not city-wide averages.`,
    },
    {
      id: "regency-price-range",
      question: "What do Regency at Summerlin homes cost in 2026?",
      answer: `Resales typically run $${(COMMUNITY.price.min / 1000).toFixed(0)}K–$${(COMMUNITY.price.max / 1000000).toFixed(1)}M+ in this Toll Brothers 55+ community.`,
      body: `Median is near $${(COMMUNITY.price.median / 1000).toFixed(0)}K. Summit, Palisades, and Pinnacle collections span 1,665–2,428 sq ft single-story homes.`,
    },
  ],
  about: [
    {
      id: "why-dr-jan-regency",
      question: "Why hire Dr. Jan Duffy for Regency real estate?",
      answer: `Ph.D. market research, $127M+ closed volume, and daily focus on ${COMMUNITY.name} resales in Summerlin South.`,
      body: `She pairs luxury service with comp-level data for offers, list prices, and 55+ buyer marketing.`,
    },
  ],
  amenities: [
    {
      id: "regency-amenities-list",
      question: "What amenities do Regency residents get?",
      answer: `22,000 sq ft clubhouse, indoor/outdoor pools, fitness, tennis, pickleball, and lifestyle programming at ${COMMUNITY.name}.`,
      body: `HOA dues help fund guard-gate security, front-yard maintenance, and resort-style common areas in The Cliffs.`,
    },
  ],
  blog: [
    {
      id: "regency-news-source",
      question: "Where do Regency buyers get market updates?",
      answer: `This blog, the market report, and direct updates from ${AGENT.name} on listings and closings in ${COMMUNITY.zipCode}.`,
      body: null,
    },
  ],
  buyingGuide: [
    {
      id: "buy-regency-steps",
      question: "How do you buy a home in Regency at Summerlin?",
      answer: `Confirm 55+ eligibility, get pre-approved, tour with a Regency specialist, then offer using recent comps in ${COMMUNITY.name}.`,
      body: `Dr. Jan Duffy walks buyers through HOA docs, collection choice, and guard-gated resale rules.`,
    },
  ],
  compare: [
    {
      id: "regency-vs-sun-city",
      question: "How does Regency compare to other Las Vegas 55+ communities?",
      answer: `Regency is a smaller Toll Brothers enclave ($700K–$1.1M+) versus larger Del Webb communities with wider price spans.`,
      body: `Compare guard gates, builder quality, floor-plan size, and HOA totals before you tour.`,
    },
  ],
  contact: [
    {
      id: "contact-regency-agent",
      question: "How do you contact a Regency at Summerlin realtor?",
      answer: `Call ${PHONE.marketing}, email ${AGENT.email}, or book a showing online. Office: ${BUSINESS.fullAddress}.`,
      body: `NAP matches the Google Business Profile for ${AGENT.name} at Berkshire Hathaway HomeServices Nevada Properties.`,
    },
  ],
  exploreLasVegas: [
    {
      id: "regency-first-search",
      question: "Can Dr. Jan Duffy help outside Regency?",
      answer: `Yes — Summerlin, Henderson, and valley-wide search — with Regency expertise when that is your target community.`,
      body: null,
    },
  ],
  faq: [
    {
      id: "regency-age-rule",
      question: "What is the age requirement for Regency at Summerlin?",
      answer: `At least one resident must be 55+. Younger spouses or partners are allowed per HOA guidelines in this guard-gated community.`,
      body: null,
    },
  ],
  floorPlans: [
    {
      id: "how-many-plans",
      question: "How many floor plans are at Regency?",
      answer: `Nine single-story Toll Brothers plans in Summit, Palisades, and Pinnacle collections from about 1,665 to 2,428 sq ft.`,
      body: null,
    },
  ],
  hoaFees: [
    {
      id: "regency-hoa-total",
      question: "How much are HOA fees at Regency?",
      answer: `About $${COMMUNITY.hoa.total}/month combined (Regency ~$${COMMUNITY.hoa.regency} + Summerlin master ~$${COMMUNITY.hoa.master}) in ${COMMUNITY.zipCode}.`,
      body: `Includes guard gate, front-yard care, clubhouse access, and master-plan amenities.`,
    },
  ],
  homesForSale: [
    {
      id: "regency-listings-today",
      question: "Where can you see Regency homes for sale today?",
      answer: `Live MLS listings for ${COMMUNITY.name} are on this page via Dr. Jan Duffy's RealScout feed — updated as homes hit the market.`,
      body: `Typical band $${(COMMUNITY.price.min / 1000).toFixed(0)}K–$${(COMMUNITY.price.max / 1000000).toFixed(1)}M for Toll Brothers resales.`,
    },
  ],
  lifestyle: [
    {
      id: "regency-55-life",
      question: "What is active adult life like at Regency?",
      answer: `Clubs, fitness classes, social events, and lock-and-leave travel — with a staffed guard gate in Summerlin South.`,
      body: null,
    },
  ],
  location: [
    {
      id: "where-is-regency",
      question: "Where is Regency at Summerlin located?",
      answer: `The Cliffs village, Summerlin South, Las Vegas, NV ${COMMUNITY.zipCode} — minutes from Downtown Summerlin and Red Rock Canyon.`,
      body: `Elevated desert terrain with Red Rock and Strip views from many homesites.`,
    },
  ],
  marketReport: [
    {
      id: "regency-market-median",
      question: "What is the Regency at Summerlin market doing now?",
      answer: `Limited inventory keeps pressure on resale pricing; median near $${(COMMUNITY.price.median / 1000).toFixed(0)}K — request a custom report for your plan.`,
      body: null,
    },
  ],
  nearbyAmenities: [
    {
      id: "near-regency-shopping",
      question: "What is near Regency at Summerlin?",
      answer: `Downtown Summerlin shopping, Red Rock Resort, trails, and Summerlin medical services within a short drive of the guard gate.`,
      body: null,
    },
  ],
  palisades: [
    {
      id: "palisades-size",
      question: "How big are Palisades Collection homes?",
      answer: `About 2,003–2,223 sq ft with dens and extended patios — mid-range luxury in ${COMMUNITY.name}.`,
      body: null,
    },
  ],
  photos: [
    {
      id: "regency-photos-what",
      question: "What do Regency photos show?",
      answer: `Desert contemporary elevations, clubhouse amenities, and mountain-backdrop settings in this Toll Brothers 55+ community.`,
      body: null,
    },
  ],
  pinnacle: [
    {
      id: "pinnacle-largest",
      question: "What is the Pinnacle Collection at Regency?",
      answer: `Largest plans up to 2,428 sq ft with premium finishes; typical resale band about $900K–$1.1M in Summerlin.`,
      body: null,
    },
  ],
  recentlySold: [
    {
      id: "regency-sold-comps",
      question: "Why check Regency sold homes?",
      answer: `Closed sales show what buyers actually paid — essential for list price and offer strategy in ${COMMUNITY.name}.`,
      body: null,
    },
  ],
  selling: [
    {
      id: "sell-regency-agent",
      question: "How do you sell a Regency at Summerlin home?",
      answer: `Price from recent comps, market to 55+ and relocation buyers, and list with ${AGENT.name}'s luxury media package.`,
      body: null,
    },
  ],
  summit: [
    {
      id: "summit-entry",
      question: "What is the Summit Collection at Regency?",
      answer: `Entry luxury plans from 1,665 sq ft — right-sized Toll Brothers homes with full guard-gated amenities.`,
      body: null,
    },
  ],
  virtualTours: [
    {
      id: "regency-virtual",
      question: "Can out-of-state buyers tour Regency virtually?",
      answer: `Yes — video, 3D, and live walkthroughs before you fly in for an in-person showing with ${AGENT.name}.`,
      body: null,
    },
  ],
};