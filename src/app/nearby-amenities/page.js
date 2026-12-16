import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import LuxuryInteriorPage from "@/components/sections/LuxuryInteriorPage";
import { COMMUNITY, PHONE } from "@/lib/constants";
import { PAGE_SEO, generatePageMetadata } from "@/lib/seo";
import { CALENDLY_BUYER_TOUR } from "@/lib/calendly";

export const metadata = generatePageMetadata({
  ...PAGE_SEO.nearbyAmenities,
  image: "/images/hero-mountain.jpg",
});

export default function NearbyAmenitiesPage() {
  return (
    <LuxuryInteriorPage
      heroKey="nearbyAmenities"
      calendlyEventKey={CALENDLY_BUYER_TOUR}
      calendlyUtmContent="nearby-amenities"
      extraHead={<BreadcrumbJsonLd items={PAGE_SEO.nearbyAmenities.breadcrumbs} />}
    >
      <h2 className="mb-3 font-playfair text-2xl text-white md:text-3xl">
        What is near Regency gates?
      </h2>
      <p className="mb-4 text-base text-gray-200 md:text-lg">
        Quiet guard-gated living with Downtown Summerlin, Red Rock, healthcare, and essentials
        minutes away.
      </p>
      <h3 className="mb-2 text-lg font-semibold text-white">Highlights</h3>
      <ul className="list-disc pl-5 text-base text-gray-200 md:text-lg">
        <li>Downtown Summerlin shopping and dining</li>
        <li>Red Rock Casino entertainment</li>
        <li>Grocery, pharmacy, and services</li>
        <li>Summerlin medical offices and hospitals</li>
      </ul>
      <p className="mt-4 text-base text-gray-200">Personalized area guide: {PHONE.marketing}.</p>
    </LuxuryInteriorPage>
  );
}