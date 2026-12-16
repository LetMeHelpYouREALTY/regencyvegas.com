import Link from "next/link";
import Image from "next/image";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import LuxuryInteriorPage from "@/components/sections/LuxuryInteriorPage";
import { COMMUNITY, PHONE } from "@/lib/constants";
import { PAGE_SEO, generatePageMetadata } from "@/lib/seo";
import { CALENDLY_BUYER_TOUR } from "@/lib/calendly";

export const metadata = generatePageMetadata({
  ...PAGE_SEO.photos,
  image: "/images/photos/regency-community.jpg",
});

const gallery = [
  {
    src: "/images/hero-mountain.jpg",
    alt: "Regency at Summerlin luxury homes with Red Rock mountain views Las Vegas",
  },
  {
    src: "/images/photos/regency-community.jpg",
    alt: "Regency at Summerlin clubhouse and community amenities",
  },
  {
    src: "/images/photos/regency-summit_370.png",
    alt: "Summit Collection Toll Brothers home exterior Regency Summerlin",
  },
  {
    src: "/images/photos/regency-palisade_370.png",
    alt: "Palisades Collection luxury home Regency at Summerlin",
  },
  {
    src: "/images/photos/regency-pinnacle_370.png",
    alt: "Pinnacle Collection premium home Regency Summerlin Nevada",
  },
];

export default function PhotosPage() {
  return (
    <LuxuryInteriorPage
      heroKey="photos"
      calendlyEventKey={CALENDLY_BUYER_TOUR}
      calendlyUtmContent="photos"
      extraHead={<BreadcrumbJsonLd items={PAGE_SEO.photos.breadcrumbs} />}
    >
      <h2 className="mb-6 font-playfair text-2xl text-white md:text-3xl">
        Architecture, amenities, and mountain setting
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {gallery.map((item) => (
          <Image
            key={item.src}
            src={item.src}
            alt={item.alt}
            width={600}
            height={400}
            className="rounded-xl border border-stone-700 object-cover"
            loading="lazy"
          />
        ))}
      </div>
      <p className="mt-8 text-base text-gray-200 md:text-lg">
        Preview online, then tour in person — see{" "}
        <Link href="/virtual-tours" className="font-semibold text-amber-400 hover:underline">
          virtual tours
        </Link>{" "}
        or {PHONE.marketing}.
      </p>
    </LuxuryInteriorPage>
  );
}