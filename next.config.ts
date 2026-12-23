import type { NextConfig } from "next";

// Default: normal Next.js server build (`next build` + `next start`) for SiteGround's Node.js hosting.
// Set STATIC_EXPORT=1 to produce a static ./out folder for plain shared hosting (uses public/.htaccess).
const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isStaticExport ? { output: "export" as const, trailingSlash: true, images: { unoptimized: true } } : {}),
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  // inline the (small) CSS into the HTML: no render-blocking stylesheet requests before first paint
  experimental: { inlineCss: true },
  // headers() is not supported with `output: "export"`; there, public/.htaccess does this job.
  ...(isStaticExport
    ? {}
    : {
        async headers() {
          return [
            {
              // Static media is not content-hashed, so revalidate monthly rather than pinning it forever.
              source: "/assets/:path*",
              headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=604800" }],
            },
            {
              source: "/llms.txt",
              headers: [{ key: "Content-Type", value: "text/plain; charset=utf-8" }],
            },
          ];
        },
      }),
};

export default nextConfig;
