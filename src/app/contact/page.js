import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import BreadcrumbTrail from "@/components/seo/BreadcrumbTrail";
import AeoContentBlocks from "@/components/seo/AeoContentBlocks";
import PageStructuredData from "@/components/seo/PageStructuredData";
import InternalLinkHub from "@/components/seo/InternalLinkHub";
import { PAGE_AEO_SECTIONS } from "@/lib/page-aeo-sections";
import { generateAeoFaqSchema } from "@/lib/schema";
import LuxuryPageHero from "@/components/sections/LuxuryPageHero";
import PostHeroListings from "@/components/sections/PostHeroListings";
import CalendlySection from "@/components/sections/CalendlySection";
import { PAGE_HEROES } from "@/lib/page-heroes";
import { AGENT, BUSINESS, PHONE, COMMUNITY } from "@/lib/constants";
import { PAGE_SEO, generatePageMetadata } from "@/lib/seo";
import ContactForm from "@/components/forms/ContactForm";
import TrackedPhoneLink from "@/components/ui/TrackedPhoneLink";
import TrackedEmailLink from "@/components/ui/TrackedEmailLink";
import GoogleMapEmbed from "@/components/ui/GoogleMapEmbed";
import GoogleActionButtons from "@/components/ui/GoogleActionButtons";
import {
  CALENDLY_BUYER_TOUR,
  CALENDLY_SELLER,
  CALENDLY_BUYER_ADVICE,
} from "@/lib/calendly";

export const metadata = generatePageMetadata({
  ...PAGE_SEO.contact,
  image: "/images/photos/regency-community.jpg",
});

export default function ContactPage() {
  const hero = PAGE_HEROES.contact;

  const contactListingAnswer = PAGE_AEO_SECTIONS.contact[0]?.answer;
  const contactAeoFaq = generateAeoFaqSchema(PAGE_AEO_SECTIONS.contact);

  return (
    <main className="bg-luxury-black">
      <PageStructuredData
        path={PAGE_SEO.contact.path}
        title={PAGE_SEO.contact.title}
        description={PAGE_SEO.contact.description}
      />
      <BreadcrumbJsonLd items={PAGE_SEO.contact.breadcrumbs} />
      {contactAeoFaq ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(contactAeoFaq) }}
        />
      ) : null}
      <div className="border-b border-stone-800 bg-luxury-black">
        <div className="mx-auto max-w-6xl px-4">
          <BreadcrumbTrail items={PAGE_SEO.contact.breadcrumbs} />
        </div>
      </div>
      <LuxuryPageHero {...hero} />
      <PostHeroListings
        title={`Searching ${COMMUNITY.name}? Start With Live Listings`}
        description="See what is active today, then pick the consult that matches your timeline."
        leadAnswer={contactListingAnswer}
      />

      <div className="mx-auto max-w-3xl px-4 py-12 md:py-16">
        <h2 className="mb-3 font-playfair text-2xl text-white md:text-3xl">
          Message Dr. Jan About Regency
        </h2>
        <p className="mb-8 text-base text-gray-200 md:text-lg">
          Tours, valuations, or early research — {AGENT.name} replies with Regency-specific data,
          not generic Las Vegas averages.
        </p>

        <div className="mb-12 rounded-2xl border border-stone-700 bg-luxury-900 p-6 shadow-soft md:p-8">
          <h3 className="mb-6 text-xl font-semibold text-white">Send a Message</h3>
          <ContactForm />
        </div>

        <div className="mb-8 rounded-2xl border border-stone-700 bg-luxury-900 p-6 shadow-soft">
          <h3 className="mb-4 text-xl font-semibold text-white">NAP &amp; Hours</h3>
          <ul className="space-y-3 text-base text-gray-200">
            <li>
              Phone/Text:{" "}
              <TrackedPhoneLink
                phone={PHONE.marketing}
                location="contact_page"
                className="font-semibold text-amber-400 hover:underline"
              >
                {PHONE.marketing}
              </TrackedPhoneLink>
            </li>
            <li>
              Email:{" "}
              <TrackedEmailLink
                email={AGENT.email}
                location="contact_page"
                className="font-semibold text-amber-400 hover:underline"
              >
                {AGENT.email}
              </TrackedEmailLink>
            </li>
            <li>
              Address: <span className="font-semibold">{BUSINESS.fullAddress}</span>
            </li>
          </ul>
          <div className="mt-6 border-t border-stone-700 pt-6">
            <h3 className="mb-3 text-lg font-semibold text-white">Business Hours</h3>
            <ul className="space-y-1 text-sm text-gray-200">
              <li className="flex justify-between">
                <span>Monday - Friday:</span>
                <span className="font-semibold">{BUSINESS.hours.monday.display}</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday - Sunday:</span>
                <span className="font-semibold">{BUSINESS.hours.saturday.display}</span>
              </li>
            </ul>
          </div>
          <div className="mt-6 border-t border-stone-700 pt-6">
            <GoogleActionButtons location="contact_page" />
          </div>
        </div>

        <div className="rounded-2xl border border-stone-700 bg-luxury-900 p-6 shadow-soft">
          <h3 className="mb-4 text-xl font-semibold text-white">Map</h3>
          <GoogleMapEmbed />
        </div>
      </div>

      <CalendlySection
        eventKey={CALENDLY_BUYER_TOUR}
        utmContent="contact-showing"
        headingLevel="h2"
      />
      <CalendlySection
        eventKey={CALENDLY_BUYER_ADVICE}
        utmContent="contact-buyer-consult"
        headingLevel="h2"
      />
      <CalendlySection
        eventKey={CALENDLY_SELLER}
        utmContent="contact-listing"
        headingLevel="h2"
      />
      <InternalLinkHub seoKey="contact" />
      <AeoContentBlocks seoKey="contact" />
    </main>
  );
}