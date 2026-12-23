import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export -> ./out, deployable to SiteGround shared hosting (public_html).
  // Cache/MIME headers live in public/.htaccess because next `headers()` is unavailable with export.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  // inline the (small) CSS into the HTML: no render-blocking stylesheet requests before first paint
  experimental: { inlineCss: true },
};

export default nextConfig;
