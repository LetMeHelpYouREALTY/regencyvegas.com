import { COLLECTIONS, COMMUNITY } from "@/lib/constants";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import LuxuryInteriorPage from "@/components/sections/LuxuryInteriorPage";
import CollectionFloorPlanContent from "@/components/sections/CollectionFloorPlanContent";
import { PAGE_SEO, generatePageMetadata } from "@/lib/seo";
import { generateFloorPlanSchema } from "@/lib/schema";
import { CALENDLY_BUYER_TOUR } from "@/lib/calendly";

export const metadata = generatePageMetadata({
  ...PAGE_SEO.pinnacle,
  image: "/images/photos/regency-pinnacle_370.png",
});

export default function PinnacleCollectionPage() {
  const col = COLLECTIONS.pinnacle;
  const schema = generateFloorPlanSchema({
    name: col.name,
    description: `Premium single-story homes in the ${col.name} at ${COMMUNITY.name}, offering ${col.sqftRange} with designer appointments in a luxury 55+ guard-gated community.`,
    priceMin: col.priceRange.min,
    priceMax: col.priceRange.max,
  });

  return (
    <LuxuryInteriorPage
      heroKey="pinnacle"
      calendlyEventKey={CALENDLY_BUYER_TOUR}
      calendlyUtmContent="pinnacle-collection"
      listingsProps={{ priceMin: col.priceRange.min, priceMax: COMMUNITY.price.max }}
      extraHead={
        <>
          <BreadcrumbJsonLd items={PAGE_SEO.pinnacle.breadcrumbs} />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        </>
      }
    >
      <CollectionFloorPlanContent
        col={col}
        imageSrc="/images/photos/regency-pinnacle_370.png"
        imageAlt="Pinnacle Collection largest luxury homes Regency at Summerlin"
      />
    </LuxuryInteriorPage>
  );
}