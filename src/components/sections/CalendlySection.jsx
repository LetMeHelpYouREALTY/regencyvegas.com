import { CALENDLY_EVENTS } from "@/lib/calendly";
import CalendlyEmbed from "@/components/widgets/CalendlyEmbed";
import LazyWhenVisible from "@/components/ui/LazyWhenVisible";
import { AGENT } from "@/lib/constants";

export default function CalendlySection({
  eventKey,
  utmContent,
  headingLevel: Heading = "h2",
}) {
  const event = CALENDLY_EVENTS[eventKey];
  if (!event) return null;

  return (
    <section
      className="border-t border-stone-800 bg-luxury-900/50 py-12 md:py-16"
      aria-labelledby={`calendly-heading-${utmContent}`}
    >
      <div className="mx-auto max-w-5xl px-4">
        <Heading
          id={`calendly-heading-${utmContent}`}
          className="mb-2 font-playfair text-2xl text-white md:text-3xl"
        >
          {event.title}
        </Heading>
        <p className="mb-2 text-sm font-medium uppercase tracking-wide text-amber-200">
          {event.durationLabel} · {AGENT.name}
        </p>
        <p className="mb-6 text-base text-gray-200 md:text-lg">{event.description}</p>
        <LazyWhenVisible minHeight={700} rootMargin="200px 0px">
          <CalendlyEmbed eventKey={eventKey} utmContent={utmContent} />
        </LazyWhenVisible>
      </div>
    </section>
  );
}