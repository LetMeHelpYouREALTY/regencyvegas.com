import { AGENT, BUSINESS, COMMUNITY, PHONE } from "@/lib/constants";

/** Visible GEO/NAP block — matches GBP + JSON-LD on every interior page. */
export default function GeoLocalBlock() {
  return (
    <section
      className="border-t border-stone-800 py-8"
      aria-labelledby="geo-local-heading"
    >
      <h2 id="geo-local-heading" className="mb-3 text-lg font-semibold text-white">
        Regency at Summerlin · Las Vegas service area
      </h2>
      <p className="max-w-2xl text-sm leading-relaxed text-gray-300 md:text-base">
        <strong className="text-white">{AGENT.name}</strong>, {AGENT.brokerage}. License{" "}
        {AGENT.license}. Hyperlocal focus: {COMMUNITY.name} in The Cliffs, Summerlin South,{" "}
        {COMMUNITY.city}, {COMMUNITY.state} {COMMUNITY.zipCode}.
      </p>
      <address className="mt-3 not-italic text-sm text-gray-300 md:text-base">
        {BUSINESS.fullAddress}
        <br />
        <a href={`tel:${PHONE.marketing.replace(/-/g, "")}`} className="text-amber-400 hover:underline">
          {PHONE.marketing}
        </a>{" "}
        · {AGENT.email}
      </address>
    </section>
  );
}