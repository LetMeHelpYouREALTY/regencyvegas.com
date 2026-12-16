import Link from "next/link";
import Image from "next/image";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import LuxuryInteriorPage from "@/components/sections/LuxuryInteriorPage";
import { COMMUNITY, PHONE } from "@/lib/constants";
import { PAGE_SEO, generatePageMetadata } from "@/lib/seo";
import { CALENDLY_BUYER_ADVICE } from "@/lib/calendly";

export const metadata = generatePageMetadata({
  ...PAGE_SEO.lifestyle,
  image: "/images/photos/regency-community.jpg",
});

export default function LifestylePage() {
  return (
    <LuxuryInteriorPage
      heroKey="lifestyle"
      calendlyEventKey={CALENDLY_BUYER_ADVICE}
      calendlyUtmContent="lifestyle"
      extraHead={<BreadcrumbJsonLd items={PAGE_SEO.lifestyle.breadcrumbs} />}
    >
      <div className="grid gap-8 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="mb-3 font-playfair text-2xl text-white md:text-3xl">
            What is daily life like at Regency?
          </h2>
          <p className="mb-4 text-base text-gray-200 md:text-lg">
            Connection, wellness, and lock-and-leave freedom — with programming from fitness to
            clubs, or quiet time in a guard-gated 55+ address.
          </p>
          <h3 className="mb-2 text-lg font-semibold text-white">Clubs and events</h3>
          <ul className="mb-4 list-disc pl-5 text-base text-gray-200">
            <li>Holiday celebrations and community parties</li>
            <li>Fitness and wellness classes</li>
            <li>Book clubs, card groups, and hobby circles</li>
            <li>Outings to dining, shows, and Las Vegas attractions</li>
          </ul>
          <p className="text-base text-gray-200">
            Explore{" "}
            <Link href="/amenities" className="font-semibold text-amber-400 hover:underline">
              amenities
            </Link>{" "}
            and{" "}
            <Link href="/location" className="font-semibold text-amber-400 hover:underline">
              location
            </Link>
            . Questions? {PHONE.marketing}.
          </p>
        </div>
        <Image
          src="/images/photos/regency-community.jpg"
          alt="Active adult lifestyle events at Regency at Summerlin"
          width={520}
          height={340}
          className="rounded-2xl border border-stone-700 object-cover"
        />
      </div>
    </LuxuryInteriorPage>
  );
}