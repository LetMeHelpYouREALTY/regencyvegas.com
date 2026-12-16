import Link from "next/link";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import LuxuryInteriorPage from "@/components/sections/LuxuryInteriorPage";
import { COMMUNITY, PHONE } from "@/lib/constants";
import { PAGE_SEO, generatePageMetadata } from "@/lib/seo";
import { CALENDLY_MARKET } from "@/lib/calendly";

export const metadata = generatePageMetadata({
  ...PAGE_SEO.hoaFees,
  image: "/images/photos/regency-community.jpg",
});

export default function HoaFeesPage() {
  return (
    <LuxuryInteriorPage
      heroKey="hoaFees"
      calendlyEventKey={CALENDLY_MARKET}
      calendlyUtmContent="hoa-fees"
      extraHead={<BreadcrumbJsonLd items={PAGE_SEO.hoaFees.breadcrumbs} />}
    >
      <h2 className="mb-3 font-playfair text-2xl text-white md:text-3xl">
        What do Regency HOA fees cover?
      </h2>
      <p className="mb-4 text-base text-gray-200 md:text-lg">
        Community HOA (~${COMMUNITY.hoa.regency}/mo) plus Summerlin master (~$
        {COMMUNITY.hoa.master}/mo) total about ${COMMUNITY.hoa.total}/mo — guard gate, front-yard
        care, clubhouse, pools, and common-area standards.
      </p>
      <h3 className="mb-2 text-lg font-semibold text-white">Typical inclusions</h3>
      <ul className="mb-4 list-disc pl-5 text-base text-gray-200 md:text-lg">
        <li>Guard-gated entry and neighborhood security</li>
        <li>Clubhouse, pools, and fitness access</li>
        <li>Common-area and front-yard maintenance</li>
        <li>Summerlin master parks and amenities contribution</li>
      </ul>
      <p className="text-base text-gray-200 md:text-lg">
        Fees support{" "}
        <Link href="/amenities" className="font-semibold text-amber-400 hover:underline">
          resort amenities
        </Link>{" "}
        and the{" "}
        <Link href="/lifestyle" className="font-semibold text-amber-400 hover:underline">
          active adult lifestyle
        </Link>
        . For dues on a specific home, call{" "}
        <span className="font-semibold text-white">{PHONE.marketing}</span>.
      </p>
    </LuxuryInteriorPage>
  );
}