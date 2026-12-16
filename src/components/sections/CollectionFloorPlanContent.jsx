import Image from "next/image";
import { COMMUNITY, PHONE } from "@/lib/constants";
import { formatLuxuryPriceShort } from "@/lib/format-price";

export default function CollectionFloorPlanContent({ col, imageSrc, imageAlt }) {
  return (
    <>
      <div className="grid gap-10 md:grid-cols-2 md:items-start">
        <div>
          <h2 className="mb-3 font-playfair text-2xl text-white md:text-3xl">
            Which {col.name} plan fits your Regency search?
          </h2>
          <p className="mb-4 text-base text-gray-200 md:text-lg">{col.description}</p>
          <p className="text-sm text-gray-300">
            {col.sqftRange} sq ft · {col.beds} beds · {col.baths} baths · lots {col.lotSize}
          </p>
        </div>
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={560}
          height={360}
          className="rounded-2xl border border-stone-700 object-cover"
        />
      </div>
      <h3 className="mb-4 mt-10 text-xl font-semibold text-white">Floor plan lineup</h3>
      <div className="mb-6 grid gap-4 md:grid-cols-3">
        {col.plans.map((plan) => (
          <div key={plan.name} className="rounded-lg border border-stone-700 bg-luxury-900 p-4">
            <h4 className="mb-2 text-lg font-semibold text-white">{plan.name}</h4>
            <p className="text-sm text-gray-300">{plan.sqft.toLocaleString()} sq ft</p>
            <p className="text-sm text-gray-300">
              {plan.beds} BD / {plan.baths} BA · {plan.garage}
            </p>
            <p className="mt-2 text-sm text-amber-400">{plan.features}</p>
          </div>
        ))}
      </div>
      <p className="rounded-lg border border-stone-700 bg-luxury-900 p-4 text-base text-gray-200">
        <span className="font-semibold text-white">Typical resale band:</span>{" "}
        {formatLuxuryPriceShort(col.priceRange.min)} – {formatLuxuryPriceShort(col.priceRange.max)}{" "}
        in{" "}
        {COMMUNITY.name}. Call{" "}
        <a href={`tel:${PHONE.marketing.replace(/-/g, "")}`} className="font-semibold text-amber-400">
          {PHONE.marketing}
        </a>{" "}
        for active matches.
      </p>
    </>
  );
}