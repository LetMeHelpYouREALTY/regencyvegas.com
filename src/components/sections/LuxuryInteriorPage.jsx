import LuxuryPageHero from "@/components/sections/LuxuryPageHero";
import PostHeroListings from "@/components/sections/PostHeroListings";
import CalendlySection from "@/components/sections/CalendlySection";
import { PAGE_HEROES } from "@/lib/page-heroes";

export default function LuxuryInteriorPage({
  heroKey,
  heroOverrides = {},
  calendlyEventKey,
  calendlyUtmContent,
  listingsProps = {},
  children,
  extraHead,
  contentClassName = "mx-auto max-w-6xl px-4 py-12 md:py-16",
}) {
  const hero = { ...PAGE_HEROES[heroKey], ...heroOverrides };

  return (
    <main className="bg-luxury-black">
      {extraHead}
      <LuxuryPageHero {...hero} />
      <PostHeroListings {...listingsProps} />
      <div className={contentClassName}>{children}</div>
      {calendlyEventKey ? (
        <CalendlySection eventKey={calendlyEventKey} utmContent={calendlyUtmContent} />
      ) : null}
    </main>
  );
}