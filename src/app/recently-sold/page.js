import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import LuxuryInteriorPage from "@/components/sections/LuxuryInteriorPage";
import { COMMUNITY, PHONE } from "@/lib/constants";
import { PAGE_SEO, generatePageMetadata } from "@/lib/seo";
import { CALENDLY_SELLER } from "@/lib/calendly";

export const metadata = generatePageMetadata({
  ...PAGE_SEO.recentlySold,
  image: "/images/hero-mountain.jpg",
});

export default function RecentlySoldPage() {
  return (
    <LuxuryInteriorPage
      heroKey="recentlySold"
      calendlyEventKey={CALENDLY_SELLER}
      calendlyUtmContent="recently-sold"
      listingsProps={{
        title: `Sold & off-market context — ${COMMUNITY.name}`,
        description:
          "Live feed focuses on active inventory; call for a custom sold report with closed prices and days on market.",
        listingStatus: "For Sale",
      }}
      extraHead={<BreadcrumbJsonLd items={PAGE_SEO.recentlySold.breadcrumbs} />}
    >
      <h2 className="mb-3 font-playfair text-2xl text-white md:text-3xl">
        Why closed sales matter in Regency
      </h2>
      <p className="mb-4 text-base text-gray-200 md:text-lg">
        List prices are only part of the story — comps show what buyers paid for plans, views, and
        upgrades in this 55+ guard-gated community.
      </p>
      <h3 className="mb-2 text-lg font-semibold text-white">Custom sold report</h3>
      <p className="text-base text-gray-200 md:text-lg">
        Dr. Jan Duffy prepares collection-level sold analysis for buyers and sellers.{" "}
        <a href={`tel:${PHONE.marketing.replace(/-/g, "")}`} className="font-semibold text-amber-400">
          {PHONE.marketing}
        </a>
      </p>
    </LuxuryInteriorPage>
  );
}