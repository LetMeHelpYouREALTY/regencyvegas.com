import Image from "next/image";

export default function LuxuryPageHero({
  image,
  imageAlt,
  eyebrow,
  title,
  lead,
  priority = false,
}) {
  return (
    <section className="relative overflow-hidden">
      <Image
        src={image}
        alt={imageAlt}
        fill
        className="object-cover"
        priority={priority}
        sizes="100vw"
        quality={55}
      />
      <div className="absolute inset-0 bg-linear-to-r from-navy-900/90 via-navy-900/80 to-navy-800/65" />
      <div className="relative z-10 mx-auto flex min-h-[320px] max-w-6xl flex-col justify-center px-4 py-14 md:min-h-[400px] md:py-20">
        <div className="max-w-3xl rounded-2xl bg-black/60 px-6 py-6 shadow-soft backdrop-blur-sm md:px-8 md:py-8">
          {eyebrow ? (
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-amber-300">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="font-playfair text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">
            {title}
          </h1>
          {lead ? (
            <p className="mt-4 text-base leading-relaxed text-gray-100 md:text-lg">{lead}</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}