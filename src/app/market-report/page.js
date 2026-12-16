import Link from "next/link";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import LuxuryInteriorPage from "@/components/sections/LuxuryInteriorPage";
import { COMMUNITY, PHONE } from "@/lib/constants";
import { PAGE_SEO, generatePageMetadata } from "@/lib/seo";
import { CALENDLY_MARKET, CALENDLY_SELLER } from "@/lib/calendly";
import CalendlySection from "@/components/sections/CalendlySection";

export const metadata = generatePageMetadata({
  ...PAGE_SEO.marketReport,
  image: "/images/photos/regency-pinnacle_370.png",
});

export default function MarketReportPage() {
  return (
    <>
      <LuxuryInteriorPage
        heroKey="marketReport"
        extraHead={<BreadcrumbJsonLd items={PAGE_SEO.marketReport.breadcrumbs} />}
      >
        <h2 className="mb-3 font-playfair text-2xl text-white md:text-3xl">
          Regency micro-market snapshot
        </h2>
        <p className="mb-4 text-base text-gray-200 md:text-lg">
          Median near ${(COMMUNITY.price.median / 1000).toFixed(0)}K in a limited-inventory 55+
          community — track closings, actives, and days on market before you buy or list.
        </p>
        <p className="mb-4 text-base text-gray-200 md:text-lg">
          Cross-check{" "}
          <Link href="/recently-sold" className="font-semibold text-amber-400 hover:underline">
            sold homes
          </Link>{" "}
          and{" "}
          <Link href="/homes-for-sale" className="font-semibold text-amber-400 hover:underline">
            current listings
          </Link>
          .
        </p>
        <h3 className="mb-2 text-lg font-semibold text-white">Custom report includes</h3>
        <ul className="mb-4 list-disc pl-5 text-base text-gray-200">
          <li>Closed sales and price per square foot by collection</li>
          <li>Active, pending, and withdrawn inventory</li>
          <li>Seasonal time-on-market patterns</li>
        </ul>
        <p className="text-base text-gray-200">
          Request a tailored report: {PHONE.marketing} or book below.
        </p>
      </LuxuryInteriorPage>
      <CalendlySection eventKey={CALENDLY_MARKET} utmContent="market-report-buyer" />
      <CalendlySection eventKey={CALENDLY_SELLER} utmContent="market-report-seller" />
    </>
  );
}