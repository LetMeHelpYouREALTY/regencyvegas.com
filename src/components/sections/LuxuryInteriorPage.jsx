import LuxuryPageHero from "@/components/sections/LuxuryPageHero";
import PostHeroListings from "@/components/sections/PostHeroListings";
import CalendlySection from "@/components/sections/CalendlySection";
import AeoContentBlocks from "@/components/seo/AeoContentBlocks";
import GeoLocalBlock from "@/components/seo/GeoLocalBlock";
import PageStructuredData from "@/components/seo/PageStructuredData";
import InternalLinkHub from "@/components/seo/InternalLinkHub";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import BreadcrumbTrail from "@/components/seo/BreadcrumbTrail";
import { generateAeoFaqSchema } from "@/lib/schema";
import { PAGE_HEROES } from "@/lib/page-heroes";
import { getPageSeoForHero } from "@/lib/seo-hero-map";
import { PAGE_AEO_SECTIONS } from "@/lib/page-aeo-sections";

export default function LuxuryInteriorPage({
  heroKey,
  heroOverrides = {},
  calendlyEventKey,
  calendlyUtmContent,
  listingsProps = {},
  children,
  extraHead,
  contentClassName = "mx-auto max-w-6xl px-4 py-12 md:py-16",
  showAeoBlocks = true,
  showGeoBlock = true,
  showInternalLinks = true,
}) {
  const hero = { ...PAGE_HEROES[heroKey], ...heroOverrides };
  const pageSeo = getPageSeoForHero(heroKey);
  const aeoSections = PAGE_AEO_SECTIONS[heroKey];
  const listingAeo = aeoSections?.[0]?.answer;
  const listingsWithAeo = listingAeo
    ? { leadAnswer: listingAeo, ...listingsProps }
    : listingsProps;
  const aeoFaqSchema =
    showAeoBlocks && heroKey !== "faq" && heroKey !== "amenities"
      ? generateAeoFaqSchema(aeoSections)
      : null;

  return (
    <main className="bg-luxury-black">
      {pageSeo ? (
        <PageStructuredData
          path={pageSeo.path}
          title={pageSeo.title}
          description={pageSeo.description}
        />
      ) : null}
      {pageSeo?.breadcrumbs ? <BreadcrumbJsonLd items={pageSeo.breadcrumbs} /> : null}
      {aeoFaqSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(aeoFaqSchema) }}
        />
      ) : null}
      {extraHead}
      {pageSeo?.breadcrumbs ? (
        <div className="border-b border-stone-800 bg-luxury-black">
          <div className="mx-auto max-w-6xl px-4">
            <BreadcrumbTrail items={pageSeo.breadcrumbs} />
          </div>
        </div>
      ) : null}
      <LuxuryPageHero {...hero} />
      <PostHeroListings {...listingsWithAeo} />
      <div className={contentClassName}>
        {children}
        {showGeoBlock ? <GeoLocalBlock /> : null}
      </div>
      {showInternalLinks ? <InternalLinkHub seoKey={heroKey} /> : null}
      {showAeoBlocks ? <AeoContentBlocks seoKey={heroKey} /> : null}
      {calendlyEventKey ? (
        <CalendlySection eventKey={calendlyEventKey} utmContent={calendlyUtmContent} />
      ) : null}
    </main>
  );
}