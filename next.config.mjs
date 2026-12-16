/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Optimize for modern browsers (reduces legacy JS polyfills)
  transpilePackages: [],
  compiler: {
    // Remove console.log in production
    removeConsole: process.env.NODE_ENV === "production" ? {
      exclude: ["error", "warn"],
    } : false,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "em.realscout.com",
      },
      {
        protocol: "https",
        hostname: "d1buiexcd5gara.cloudfront.net",
      },
    ],
    formats: ["image/avif", "image/webp"], // Prefer AVIF over WebP
    // Increase cache lifetime for optimized images (seconds)
    minimumCacheTTL: 2678400, // 31 days
    // Optimize image quality defaults
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  async redirects() {
    return [
      // Legacy listing routes from the pre-2026 Vite site -> current homes-for-sale page
      { source: "/allproperties", destination: "/homes-for-sale", permanent: true },
      { source: "/properties", destination: "/homes-for-sale", permanent: true },
      { source: "/listings", destination: "/homes-for-sale", permanent: true },
      { source: "/home", destination: "/", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://em.realscout.com https://www.realscout.com https://assets.calendly.com https://calendly.com https://www.googletagmanager.com https://www.google-analytics.com https://widgetbe.com; connect-src 'self' https://www.realscout.com https://em.realscout.com https://calendly.com https://assets.calendly.com https://www.google-analytics.com https://analytics.google.com https://widgetbe.com; frame-src 'self' https://calendly.com https://assets.calendly.com https://www.google.com https://maps.google.com; img-src 'self' data: https: blob:; style-src 'self' 'unsafe-inline' https://assets.calendly.com https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com https://assets.calendly.com https://widgetbe.com;",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
