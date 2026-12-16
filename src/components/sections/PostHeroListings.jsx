import Link from "next/link";
import RealScoutListings from "@/components/widgets/RealScoutListings";
import { COMMUNITY } from "@/lib/constants";

export default function PostHeroListings({
  title = `Live MLS Listings — ${COMMUNITY.name}`,
  description = `Resale homes in Regency's luxury price range, updated from the Las Vegas MLS via Dr. Jan Duffy's RealScout office feed.`,
  leadAnswer,
  priceMin = COMMUNITY.price.min,
  priceMax = COMMUNITY.price.max,
  listingStatus = "For Sale",
}) {
  return (
    <section
      className="border-b border-stone-800 bg-luxury-black py-10 md:py-14"
      aria-labelledby="post-hero-listings-heading"
    >
      <div className="mx-auto max-w-6xl px-4">
        <h2
          id="post-hero-listings-heading"
          className="mb-2 font-playfair text-2xl text-white md:text-3xl"
        >
          {title}
        </h2>
        <p className="mb-2 max-w-3xl text-sm text-gray-300 md:text-base">{description}</p>
        {leadAnswer ? (
          <p className="mb-6 max-w-3xl text-base font-medium text-amber-100/95 md:text-lg">
            {leadAnswer}
          </p>
        ) : (
          <p className="mb-6 max-w-3xl text-sm text-gray-400 md:text-base">
            Serving buyers in {COMMUNITY.zipCode} and The Cliffs, Summerlin South, Las Vegas.{" "}
            <Link
              href="/homes-for-sale"
              className="font-medium text-amber-400/90 underline-offset-2 hover:underline"
            >
              Browse Regency MLS listings
            </Link>{" "}
            or{" "}
            <Link
              href="/floor-plans"
              className="font-medium text-amber-400/90 underline-offset-2 hover:underline"
            >
              compare floor plans
            </Link>
            .
          </p>
        )}
        <RealScoutListings
          priceMin={priceMin}
          priceMax={priceMax}
          listingStatus={listingStatus}
        />
        <p className="mt-4 text-xs leading-relaxed text-gray-400">
          Listing data deemed reliable but not guaranteed. © Greater Las Vegas Association of
          REALTORS® (GLVAR). Dr. Jan Duffy, Berkshire Hathaway HomeServices Nevada Properties.
        </p>
      </div>
    </section>
  );
}