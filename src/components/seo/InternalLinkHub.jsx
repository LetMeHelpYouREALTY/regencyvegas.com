import Link from "next/link";
import { PAGE_INTERNAL_LINKS } from "@/lib/page-internal-links";

export default function InternalLinkHub({ seoKey }) {
  const config = PAGE_INTERNAL_LINKS[seoKey];
  if (!config?.related?.length) return null;

  return (
    <nav
      className="border-t border-stone-800 py-8"
      aria-labelledby={`internal-links-${seoKey}`}
    >
      <div className="mx-auto max-w-6xl px-4">
        {config.back ? (
          <p className="mb-4 text-sm">
            <Link
              href={config.back.href}
              className="font-medium text-amber-400 underline-offset-2 hover:underline"
            >
              ← {config.back.label}
            </Link>
          </p>
        ) : null}
        <h2
          id={`internal-links-${seoKey}`}
          className="mb-4 font-playfair text-xl text-white md:text-2xl"
        >
          Related Regency guides
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {config.related.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block rounded-lg border border-stone-700/80 bg-luxury-900/40 px-4 py-3 text-sm font-medium text-gray-100 transition-colors hover:border-amber-500/40 hover:text-white"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}