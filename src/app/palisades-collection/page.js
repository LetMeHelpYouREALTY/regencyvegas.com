import { COLLECTIONS, COMMUNITY } from "@/lib/constants";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import LuxuryInteriorPage from "@/components/sections/LuxuryInteriorPage";
import CollectionFloorPlanContent from "@/components/sections/CollectionFloorPlanContent";
import { PAGE_SEO, generatePageMetadata } from "@/lib/seo";
import { generateFloorPlanSchema } from "@/lib/schema";
import { CALENDLY_BUYER_TOUR } from "@/lib/calendly";

export const metadata = generatePageMetadata({
  ...PAGE_SEO.palisades,
  image: "/images/photos/regency-palisade_370.png",
});

export default function PalisadesCollectionPage() {
  const col = COLLECTIONS.palisades;
  const schema = generateFloorPlanSchema({
    name: col.name,
    description: `Larger single-story homes in the ${col.name} at ${COMMUNITY.name}, offering ${col.sqftRange} with ${col.beds} bedrooms plus den and ${col.baths} baths in a luxury 55+ community.`,
    priceMin: col.priceRange.min,
    priceMax: col.priceRange.max,
  });

  return (
    <LuxuryInteriorPage
      heroKey="palisades"
      calendlyEventKey={CALENDLY_BUYER_TOUR}
      calendlyUtmContent="palisades-collection"
      listingsProps={{ priceMin: col.priceRange.min, priceMax: col.priceRange.max }}
      extraHead={
        <>
          <BreadcrumbJsonLd items={PAGE_SEO.palisades.breadcrumbs} />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        </>
      }
    >
      <CollectionFloorPlanContent
        col={col}
        imageSrc="/images/photos/regency-palisade_370.png"
        imageAlt="Palisades Collection luxury floor plan home Regency Summerlin"
      />
    </LuxuryInteriorPage>
  );
}