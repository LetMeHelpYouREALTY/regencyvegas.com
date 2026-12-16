import Link from "next/link";
import Image from "next/image";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import LuxuryInteriorPage from "@/components/sections/LuxuryInteriorPage";
import { COMMUNITY, PHONE } from "@/lib/constants";
import { PAGE_SEO, generatePageMetadata } from "@/lib/seo";
import { generateFAQSchema } from "@/lib/schema";
import { CALENDLY_BUYER_TOUR } from "@/lib/calendly";

export const metadata = generatePageMetadata({
  ...PAGE_SEO.amenities,
  image: "/images/photos/regency-community.jpg",
});

const amenitiesFaqs = [
  {
    question: "What amenities are included at Regency at Summerlin?",
    answer: `Residents at ${COMMUNITY.name} use a private clubhouse with indoor and outdoor pools, fitness studios, lounges, and multi-purpose rooms, plus tennis and pickleball courts and walking paths.`,
  },
  {
    question: "Is there a lifestyle program at Regency?",
    answer: `Yes. ${COMMUNITY.name} runs fitness classes, clubs, social events, and educational programs through on-site lifestyle staff and resident committees.`,
  },
  {
    question: "Can buyers tour the clubhouse before purchasing?",
    answer: `Prospective buyers can often tour common areas with an agent. For current availability call ${PHONE.marketing}.`,
  },
];

const amenitiesFaqSchema = generateFAQSchema(amenitiesFaqs);

export default function AmenitiesPage() {
  return (
    <LuxuryInteriorPage
      heroKey="amenities"
      calendlyEventKey={CALENDLY_BUYER_TOUR}
      calendlyUtmContent="amenities"
      extraHead={
        <>
          <BreadcrumbJsonLd items={PAGE_SEO.amenities.breadcrumbs} />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(amenitiesFaqSchema) }}
          />
        </>
      }
    >
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="mb-3 font-playfair text-2xl text-white md:text-3xl">
            What does the Regency clubhouse include?
          </h2>
          <p className="mb-4 text-base text-gray-200 md:text-lg">
            A 22,000 sq ft private clubhouse anchors resort-style living — indoor and outdoor pools,
            state-of-the-art fitness, movement studios, and gathering spaces designed for connection.
          </p>
          <h3 className="mb-2 text-lg font-semibold text-white">Sports and wellness outdoors</h3>
          <ul className="mb-4 list-disc pl-5 text-base text-gray-200 md:text-lg">
            <li>Resort-style pool and spa</li>
            <li>Tennis and pickleball courts</li>
            <li>Walking paths with mountain views</li>
          </ul>
          <p className="text-base text-gray-200 md:text-lg">
            Pair amenities with{" "}
            <Link href="/lifestyle" className="font-semibold text-amber-400 hover:underline">
              lifestyle programming
            </Link>{" "}
            and{" "}
            <Link href="/hoa-fees" className="font-semibold text-amber-400 hover:underline">
              HOA inclusions
            </Link>
            .
          </p>
        </div>
        <Image
          src="/images/photos/regency-community.jpg"
          alt="Regency at Summerlin clubhouse pool and luxury amenities"
          width={600}
          height={400}
          className="rounded-2xl border border-stone-700 object-cover shadow-soft"
        />
      </div>
      <section className="mt-10" aria-labelledby="amenities-faq-heading">
        <h2 id="amenities-faq-heading" className="mb-4 font-playfair text-2xl text-white">
          Amenities FAQ
        </h2>
        <div className="space-y-4">
          {amenitiesFaqs.map((item) => (
            <details
              key={item.question}
              className="rounded-lg border border-stone-700 bg-luxury-900 p-4"
            >
              <summary className="cursor-pointer font-semibold text-white hover:text-amber-400">
                {item.question}
              </summary>
              <p className="mt-3 text-gray-200">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </LuxuryInteriorPage>
  );
}