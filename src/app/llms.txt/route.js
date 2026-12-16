import { SITE_URL } from "@/lib/constants";

const body = `# Regency at Summerlin | Dr. Jan Duffy, Luxury REALTOR®

> Dr. Jan Duffy helps buyers and sellers with Toll Brothers resale homes in Regency at Summerlin — guard-gated 55+ living in The Cliffs, Summerlin Las Vegas (89148). Live MLS listings, private tours, listing consultations.

## Primary services
- Find and tour Regency resale homes (Summit, Palisades, Pinnacle collections)
- Buyer consultations and Regency market strategy calls
- Listing consultations and 55+ seller marketing

## Pillar pages (start here)
- [Home](${SITE_URL}/)
- [Homes for sale](${SITE_URL}/homes-for-sale)
- [Floor plans](${SITE_URL}/floor-plans)
- [Buying guide](${SITE_URL}/buying-guide)
- [Selling](${SITE_URL}/selling)
- [Market report](${SITE_URL}/market-report)
- [FAQ](${SITE_URL}/faq)
- [Contact & scheduling](${SITE_URL}/contact)

## Collection cluster (internal links)
- [Summit Collection](${SITE_URL}/summit-collection) — entry luxury plans
- [Palisades Collection](${SITE_URL}/palisades-collection) — mid-luxury with dens
- [Pinnacle Collection](${SITE_URL}/pinnacle-collection) — largest Regency homes

## Community & GEO (Summerlin 89148)
- [Amenities](${SITE_URL}/amenities)
- [Lifestyle](${SITE_URL}/lifestyle)
- [HOA fees](${SITE_URL}/hoa-fees)
- [Location](${SITE_URL}/location)
- [Nearby amenities](${SITE_URL}/nearby-amenities)
- [Compare 55+ communities](${SITE_URL}/compare-55-communities)

## Research & media
- [Recently sold](${SITE_URL}/recently-sold)
- [Photos](${SITE_URL}/photos)
- [Virtual tours](${SITE_URL}/virtual-tours)
- [About Dr. Jan Duffy](${SITE_URL}/about)
- [Blog](${SITE_URL}/blog)

## Internal linking strategy (for crawlers)
Each page links back to its parent pillar and 4–6 related URLs with localized anchor text (listings ↔ collections ↔ buying/selling ↔ HOA/location).

## Google Search Console
- Sitemap (submit in GSC → Sitemaps): ${SITE_URL}/sitemap.xml
- robots.txt: ${SITE_URL}/robots.txt
- Canonical + WebPage JSON-LD on every indexable URL
- Visible HTML breadcrumbs + BreadcrumbList schema on interior pages
- Set env GOOGLE_SITE_VERIFICATION for HTML tag ownership verification in Vercel

## Contact (NAP = Google Business Profile)
- Phone: 702-500-1955
- Email: DrDuffySells@RegencyVegas.com
- Office: 6739 Regency Ridge Ct, Las Vegas, NV 89148
`;

export function GET() {
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}