import { SITE_URL } from "@/lib/constants";
import { PAGE_SEO } from "@/lib/seo";

/** Stagger lastmod by route class so sitemap is not uniform (SEO/AEO hygiene). */
function lastModForPath(path) {
  const base = new Date("2026-12-16T08:00:00.000Z");
  if (path === "/") return new Date("2026-12-16T09:00:00.000Z");
  if (path.includes("collection") || path === "/homes-for-sale") {
    return new Date(base.getTime() + 3 * 86400000);
  }
  if (path === "/market-report" || path === "/recently-sold") {
    return new Date(base.getTime() + 2 * 86400000);
  }
  return base;
}

export default function sitemap() {
  return Object.values(PAGE_SEO).map((page) => ({
    url: `${SITE_URL}${page.path}`,
    lastModified: lastModForPath(page.path),
    changeFrequency: page.path === "/" ? "weekly" : "monthly",
    priority: page.path === "/" ? 1 : page.path === "/homes-for-sale" ? 0.95 : 0.8,
  }));
}