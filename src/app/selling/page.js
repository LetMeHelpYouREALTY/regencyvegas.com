import Image from "next/image";
import { COMMUNITY, PHONE } from "@/lib/constants";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import LuxuryInteriorPage from "@/components/sections/LuxuryInteriorPage";
import { PAGE_SEO, generatePageMetadata } from "@/lib/seo";
import { CALENDLY_SELLER } from "@/lib/calendly";

export const metadata = generatePageMetadata({
  ...PAGE_SEO.selling,
  image: "/images/photos/regency-pinnacle_370.png",
});

export default function SellingPage() {
  return (
    <LuxuryInteriorPage
      heroKey="selling"
      calendlyEventKey={CALENDLY_SELLER}
      calendlyUtmContent="selling"
      extraHead={<BreadcrumbJsonLd items={PAGE_SEO.selling.breadcrumbs} />}
    >
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="mb-3 font-playfair text-2xl text-white md:text-3xl">
            How do you maximize Regency resale value?
          </h2>
          <p className="mb-4 text-base text-gray-200 md:text-lg">
            Subdivision-level comps, 55+ buyer targeting, and showing plans tuned to what relocators
            pay premiums for in {COMMUNITY.name}.
          </p>
          <h3 className="mb-2 text-lg font-semibold text-white">Listing services include</h3>
          <ul className="mb-4 list-disc pl-5 text-base text-gray-200 md:text-lg">
            <li>Pricing from recent Regency closings, not portal estimates</li>
            <li>Professional media and optional virtual tours</li>
            <li>Relocation and active-adult marketing</li>
            <li>Staging and showing strategy</li>
          </ul>
          <p className="text-base text-gray-200 md:text-lg">
            Call{" "}
            <a href={`tel:${PHONE.marketing.replace(/-/g, "")}`} className="font-semibold text-amber-400">
              {PHONE.marketing}
            </a>{" "}
            or book a listing consult below.
          </p>
        </div>
        <Image
          src="/images/photos/regency-pinnacle_370.png"
          alt="Sell Regency at Summerlin luxury home with Dr Jan Duffy"
          width={560}
          height={360}
          className="rounded-2xl border border-stone-700 object-cover"
        />
      </div>

      <section className="mt-12 rounded-lg border border-stone-700 bg-luxury-900 p-6">
        <h2 className="mb-4 font-playfair text-xl text-white">Need a faster path?</h2>
        <p className="mb-4 text-gray-200">
          Dr. Jan Duffy also coordinates cash offers and estate transitions when timing is tight.
        </p>
        <ul className="space-y-2 text-base text-gray-200">
          <li>
            <a
              href="https://speedycashhomeoffers.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400 hover:underline"
            >
              Cash offers in 24–48 hours →
            </a>
          </li>
          <li>
            <a
              href="https://wealthtransitionplanning.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400 hover:underline"
            >
              Estate &amp; probate property sales →
            </a>
          </li>
        </ul>
      </section>
    </LuxuryInteriorPage>
  );
}