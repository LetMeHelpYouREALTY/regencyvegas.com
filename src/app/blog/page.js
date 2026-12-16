import Link from "next/link";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import LuxuryInteriorPage from "@/components/sections/LuxuryInteriorPage";
import { COMMUNITY, PHONE } from "@/lib/constants";
import { PAGE_SEO, generatePageMetadata } from "@/lib/seo";
import { CALENDLY_MARKET } from "@/lib/calendly";

export const metadata = generatePageMetadata({
  ...PAGE_SEO.blog,
  image: "/images/hero-mountain.jpg",
});

export default function BlogPage() {
  return (
    <LuxuryInteriorPage
      heroKey="blog"
      calendlyEventKey={CALENDLY_MARKET}
      calendlyUtmContent="blog"
      extraHead={<BreadcrumbJsonLd items={PAGE_SEO.blog.breadcrumbs} />}
    >
      <h2 className="mb-3 font-playfair text-2xl text-white md:text-3xl">
        Regency news, market notes, and buyer tips
      </h2>
      <p className="mb-4 text-base text-gray-200 md:text-lg">
        Articles on pricing, listings, amenities, and Las Vegas 55+ comparisons — curated by Dr. Jan
        Duffy for {COMMUNITY.name} buyers and sellers.
      </p>
      <p className="mb-4 text-base text-gray-200 md:text-lg">
        Read the{" "}
        <Link href="/market-report" className="font-semibold text-amber-400 hover:underline">
          market report
        </Link>{" "}
        and browse{" "}
        <Link href="/homes-for-sale" className="font-semibold text-amber-400 hover:underline">
          active listings
        </Link>
        .
      </p>
      <p className="text-base text-gray-200">Request a topic or call {PHONE.marketing}.</p>
    </LuxuryInteriorPage>
  );
}