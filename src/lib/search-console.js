import { SITE_URL } from "./constants";

/** Submit this URL in Google Search Console → Sitemaps */
export const GSC_SITEMAP_URL = `${SITE_URL}/sitemap.xml`;

/** Optional HTML tag verification — set GOOGLE_SITE_VERIFICATION in Vercel env */
export function getGoogleSiteVerification() {
  const token = process.env.GOOGLE_SITE_VERIFICATION?.trim();
  if (!token) return undefined;
  return { google: token };
}

/** Defaults aligned with Google Search indexing guidance */
export const googleBotRobots = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
};