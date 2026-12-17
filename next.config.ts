import type { NextConfig } from "next";

/**
 * Two build modes:
 *  - Default: full application (server-rendered content, forms, admin panel, API).
 *  - NEXT_PUBLIC_STATIC_EXPORT=true: frontend-only static export (`npm run export:static`)
 *    used by static hosts such as Render Static Sites.
 */
const STATIC_EXPORT = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

const nextConfig: NextConfig = {
  output: STATIC_EXPORT ? "export" : undefined,
  // Keep the server build (.next) intact while producing the static export.
  distDir: STATIC_EXPORT ? ".next-static" : undefined,
  trailingSlash: STATIC_EXPORT ? true : undefined,
  images: STATIC_EXPORT
    ? { unoptimized: true }
    : {
        formats: ["image/avif", "image/webp"],
        deviceSizes: [360, 420, 640, 768, 960, 1080, 1280, 1600, 1920],
      },
  ...(STATIC_EXPORT
    ? {}
    : {
        async headers() {
          return [
            { source: "/images/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
          ];
        },
      }),
};

export default nextConfig;
