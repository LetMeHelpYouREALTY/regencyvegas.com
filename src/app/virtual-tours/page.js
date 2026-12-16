import Link from "next/link";
import Image from "next/image";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import LuxuryInteriorPage from "@/components/sections/LuxuryInteriorPage";
import { COMMUNITY, PHONE } from "@/lib/constants";
import { PAGE_SEO, generatePageMetadata } from "@/lib/seo";
import { CALENDLY_BUYER_TOUR } from "@/lib/calendly";

export const metadata = generatePageMetadata({
  ...PAGE_SEO.virtualTours,
  image: "/images/photos/regency-palisade_370.png",
});

export default function VirtualToursPage() {
  return (
    <LuxuryInteriorPage
      heroKey="virtualTours"
      calendlyEventKey={CALENDLY_BUYER_TOUR}
      calendlyUtmContent="virtual-tours"
      extraHead={<BreadcrumbJsonLd items={PAGE_SEO.virtualTours.breadcrumbs} />}
    >
      <div className="grid gap-8 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="mb-3 font-playfair text-2xl text-white md:text-3xl">
            Tour Regency from anywhere
          </h2>
          <p className="mb-4 text-base text-gray-200 md:text-lg">
            Video walkthroughs, 3D tours, and live appointments for out-of-state buyers researching{" "}
            {COMMUNITY.name}.
          </p>
          <p className="text-base text-gray-200">
            Start with{" "}
            <Link href="/photos" className="font-semibold text-amber-400 hover:underline">
              photos
            </Link>{" "}
            and{" "}
            <Link href="/homes-for-sale" className="font-semibold text-amber-400 hover:underline">
              listings
            </Link>
            , then book a showing at {PHONE.marketing}.
          </p>
        </div>
        <Image
          src="/images/photos/regency-palisade_370.png"
          alt="Virtual tour preview of Regency at Summerlin luxury home"
          width={520}
          height={340}
          className="rounded-2xl border border-stone-700 object-cover"
        />
      </div>
    </LuxuryInteriorPage>
  );
}