import { PAGE_AEO_SECTIONS } from "@/lib/page-aeo-sections";

export default function AeoContentBlocks({ seoKey }) {
  const sections = PAGE_AEO_SECTIONS[seoKey];
  if (!sections?.length) return null;

  return (
    <section
      className="border-t border-stone-800 bg-luxury-900/30 py-10 md:py-12"
      aria-labelledby={`aeo-sections-${seoKey}`}
    >
      <div className="mx-auto max-w-6xl px-4">
        <h2 id={`aeo-sections-${seoKey}`} className="sr-only">
          Regency at Summerlin questions answered
        </h2>
        <div className="space-y-8">
          {sections.map((block) => (
            <article key={block.id} className="max-w-3xl">
              <h2 className="mb-2 font-playfair text-xl text-white md:text-2xl">
                {block.question}
              </h2>
              <p className="text-base font-medium leading-snug text-amber-100/95 md:text-lg">
                {block.answer}
              </p>
              {block.body ? (
                <p className="mt-3 text-base leading-relaxed text-gray-300">{block.body}</p>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}