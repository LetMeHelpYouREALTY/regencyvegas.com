import Link from "next/link";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import LuxuryInteriorPage from "@/components/sections/LuxuryInteriorPage";
import { AGENT, COMMUNITY, PHONE, BUSINESS } from "@/lib/constants";
import { PAGE_SEO, generatePageMetadata } from "@/lib/seo";
import { CALENDLY_BUYER_ADVICE } from "@/lib/calendly";
import FiftyPlusCommunities from "@/components/SeoLinks/FiftyPlusCommunities";
import Image from "next/image";

export const metadata = generatePageMetadata({
  ...PAGE_SEO.about,
  image: "/images/hero-mountain.jpg",
});

export default function AboutPage() {
  return (
    <LuxuryInteriorPage
      heroKey="about"
      calendlyEventKey={CALENDLY_BUYER_ADVICE}
      calendlyUtmContent="about"
      extraHead={<BreadcrumbJsonLd items={PAGE_SEO.about.breadcrumbs} />}
    >
      <div className="grid gap-10 md:grid-cols-2 md:items-start">
        <div>
          <h2 className="mb-3 font-playfair text-2xl text-white md:text-3xl">
            Who helps you find a home in Regency?
          </h2>
          <p className="mb-4 text-base leading-relaxed text-gray-200 md:text-lg">
            {AGENT.name} is a top-producing Las Vegas luxury REALTOR® with a Ph.D. in market
            research, $127M+ in closed sales, and 500+ families served. She focuses on{" "}
            {COMMUNITY.name} resales — pricing, tours, and negotiation inside this guard-gated Toll
            Brothers 55+ address.
          </p>
          <h3 className="mb-2 text-lg font-semibold text-white">Regency-first buyer services</h3>
          <p className="mb-4 text-base text-gray-200 md:text-lg">
            Collection comparisons, HOA education, showing strategy, and offer structure backed by
            subdivision comps — not generic city averages.
          </p>
          <h3 className="mb-2 text-lg font-semibold text-white">Seller representation in Regency</h3>
          <p className="text-base text-gray-200 md:text-lg">
            Marketing to qualified 55+ and relocation buyers, premium photography, and pricing tied to
            what buyers paid on the same streets.
          </p>
        </div>
        <div className="overflow-hidden rounded-2xl border border-stone-700 bg-luxury-900">
          <Image
            src="/images/photos/regency-community.jpg"
            alt="Dr Jan Duffy Regency at Summerlin luxury realtor community clubhouse"
            width={640}
            height={420}
            className="h-56 w-full object-cover md:h-64"
          />
          <div className="p-6">
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-amber-400">
              NAP — matches Google Business Profile
            </h3>
            <p className="text-sm text-gray-200">{BUSINESS.fullAddress}</p>
            <p className="mt-2 text-sm text-gray-200">
              <a href={`tel:${PHONE.marketing.replace(/-/g, "")}`} className="font-semibold text-white">
                {PHONE.marketing}
              </a>{" "}
              · {AGENT.email}
            </p>
          </div>
        </div>
      </div>
      <p className="mt-8 text-base text-gray-200 md:text-lg">
        Explore{" "}
        <Link href="/homes-for-sale" className="font-semibold text-amber-400 hover:underline">
          Regency homes for sale
        </Link>{" "}
        or{" "}
        <Link href="/contact" className="font-semibold text-amber-400 hover:underline">
          book time with {AGENT.name}
        </Link>
        .
      </p>
      <div className="mt-12">
        <FiftyPlusCommunities title="Dr. Jan Duffy Serves Las Vegas 55+ Luxury Communities" />
      </div>
    </LuxuryInteriorPage>
  );
}