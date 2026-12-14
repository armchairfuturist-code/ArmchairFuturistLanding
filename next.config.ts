import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

// `next dev` runs in Node, where there is no D1 binding unless the adapter
// loads the wrangler config. Without this every API route that stores a lead
// throws in local development.
initOpenNextCloudflareForDev();

const nextConfig: NextConfig = {
  output: "standalone",
  // src/app/llms-full.txt/route.ts reads public/llms.txt at build time. The
  // output file tracer then copies that single file into
  // .next/standalone/public/, and the Worker serves that directory as the
  // static root — which hides every other file in public/ (images, favicon,
  // fonts). The route is force-static, so nothing needs it at
  // runtime. Keep public/ out of the trace so the real public/ is served.
  outputFileTracingExcludes: {
    "*": ["./public/**/*"],
  },
  turbopack: {
    root: process.cwd(),
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "date-fns"],
  },
  images: {
    // Cloudflare Workers has no image optimizer. The adapter's /_next/image
    // endpoint needs the Cloudflare Images binding, which is a paid add-on, so
    // next/image serves the original files from Workers Static Assets instead.
    // The tradeoff is no width variants: revisit with pre-generated responsive
    // files if image weight ever shows up in the LCP numbers.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "substackcdn.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "substack-post-media.s3.amazonaws.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
  async rewrites() {
    return [
      { source: "/sitemap-ai.xml", destination: "/sitemap.xml" },
      // Markdown copies: /about.md -> /api/markdown/about.
      // The .md suffix is matched explicitly; the route handler serves
      // text/markdown generated from structured sources (see
      // src/content/markdown-pages.ts). Unknown .md paths 404 from the handler.
      { source: "/index.md", destination: "/api/markdown" },
      { source: "/:path*.md", destination: "/api/markdown/:path*" },
    ];
  },
  async redirects() {
    return [
      // The Open Graph card moved from a generated route to a designed static
      // PNG. Social platforms cached the old URL, so keep it resolving.
      { source: "/opengraph-image", destination: "/og-card.png", permanent: true },
      // 2026-06 slug rename dropped the "the-" prefix; old URLs were published
      // in sitemaps and return soft-404 shells without this redirect.
      ...["stalled-executive", "curious-professional", "ready-builder", "overwhelmed-leader"].map(
        (slug) => ({
          source: `/assessment/result/the-${slug}`,
          destination: `/assessment/result/${slug}`,
          permanent: true,
        }),
      ),
    ];
  },
  async headers() {
    return [
      ...(process.env.AF_MOTION_PREVIEW === "1" ? [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }] : []),
      {
        source: "/:path*",
        headers: [
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            // The dev server's client bundle and React Refresh evaluate strings
            // as JavaScript. Without 'unsafe-eval' the CSP blocks them, the
            // bundle never runs, React never hydrates, and every entrance
            // animation stays at its initial opacity: 0 — the page renders but
            // looks blank. Production builds do not need it and stay strict.
            value:
              `default-src 'self'; script-src 'self' 'unsafe-inline'${
                process.env.NODE_ENV === "production" ? "" : " 'unsafe-eval'"
              } https://www.googletagmanager.com https://connect.facebook.net https://snap.licdn.com; connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://*.googleapis.com https://www.facebook.com https://px.ads.linkedin.com https://fonts.googleapis.com https://fonts.gstatic.com; img-src 'self' data: https: https://substackcdn.com https://substack-post-media.s3.amazonaws.com https://images.unsplash.com https://www.facebook.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; frame-src https://www.facebook.com https://www.youtube-nocookie.com https://www.youtube.com; object-src 'none'; base-uri 'none';`,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
