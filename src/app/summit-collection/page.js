import { COLLECTIONS, COMMUNITY } from "@/lib/constants";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import LuxuryInteriorPage from "@/components/sections/LuxuryInteriorPage";
import CollectionFloorPlanContent from "@/components/sections/CollectionFloorPlanContent";
import { PAGE_SEO, generatePageMetadata } from "@/lib/seo";
import { generateFloorPlanSchema } from "@/lib/schema";
import { CALENDLY_BUYER_TOUR } from "@/lib/calendly";

export const metadata = generatePageMetadata({
  ...PAGE_SEO.summit,
  image: "/images/photos/regency-summit_370.png",
});

export default function SummitCollectionPage() {
  const col = COLLECTIONS.summit;
  const schema = generateFloorPlanSchema({
    name: col.name,
    description: `Single-story homes in the ${col.name} at ${COMMUNITY.name}, offering ${col.sqftRange} with ${col.beds} bedrooms and ${col.baths} baths in a Toll Brothers 55+ guard-gated community in Las Vegas.`,
    priceMin: col.priceRange.min,
    priceMax: col.priceRange.max,
  });

  return (
    <LuxuryInteriorPage
      heroKey="summit"
      calendlyEventKey={CALENDLY_BUYER_TOUR}
      calendlyUtmContent="summit-collection"
      listingsProps={{ priceMin: col.priceRange.min, priceMax: col.priceRange.max }}
      extraHead={
        <>
          <BreadcrumbJsonLd items={PAGE_SEO.summit.breadcrumbs} />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        </>
      }
    >
      <CollectionFloorPlanContent
        col={col}
        imageSrc="/images/photos/regency-summit_370.png"
        imageAlt="Summit Collection Toll Brothers home at Regency at Summerlin Las Vegas"
      />
    </LuxuryInteriorPage>
  );
}