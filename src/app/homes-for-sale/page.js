import Link from "next/link";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import LuxuryInteriorPage from "@/components/sections/LuxuryInteriorPage";
import { COMMUNITY, PHONE } from "@/lib/constants";
import { PAGE_SEO, generatePageMetadata } from "@/lib/seo";
import { CALENDLY_BUYER_TOUR } from "@/lib/calendly";

export const metadata = generatePageMetadata({
  ...PAGE_SEO.homesForSale,
  image: "/images/hero-mountain.jpg",
});

export default function HomesForSalePage() {
  return (
    <LuxuryInteriorPage
      heroKey="homesForSale"
      calendlyEventKey={CALENDLY_BUYER_TOUR}
      calendlyUtmContent="homes-for-sale"
      extraHead={<BreadcrumbJsonLd items={PAGE_SEO.homesForSale.breadcrumbs} />}
    >
      <h2 className="mb-3 font-playfair text-2xl text-white md:text-3xl">
        How do you buy a resale home in Regency?
      </h2>
      <p className="mb-4 text-base text-gray-200 md:text-lg">
        Listings above refresh from the Las Vegas MLS. Resales span Summit, Palisades, and Pinnacle
        collections — single-story Toll Brothers homes in a guard-gated 55+ community.
      </p>
      <h3 className="mb-2 text-lg font-semibold text-white">Compare before you tour</h3>
      <p className="mb-4 text-base text-gray-200 md:text-lg">
        Review{" "}
        <Link href="/recently-sold" className="font-semibold text-amber-400 hover:underline">
          recent Regency sales
        </Link>
        ,{" "}
        <Link href="/floor-plans" className="font-semibold text-amber-400 hover:underline">
          all nine floor plans
        </Link>
        , and{" "}
        <Link href="/buying-guide" className="font-semibold text-amber-400 hover:underline">
          the buying guide
        </Link>
        .
      </p>
      <h3 className="mb-2 text-lg font-semibold text-white">Private tours with subdivision comps</h3>
      <p className="text-base text-gray-200 md:text-lg">
        Call or text{" "}
        <a href={`tel:${PHONE.marketing.replace(/-/g, "")}`} className="font-semibold text-white">
          {PHONE.marketing}
        </a>{" "}
        — or book a showing below — for disclosures, HOA detail, and how each home compares inside{" "}
        {COMMUNITY.name}.
      </p>
    </LuxuryInteriorPage>
  );
}