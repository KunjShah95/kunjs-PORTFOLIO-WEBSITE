import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // One timestamp per deploy, inlined at build so `dateModified` in JSON-LD and
  // /api/portfolio.json is a real freshness signal instead of a guess.
  env: {
    NEXT_PUBLIC_BUILD_TIME: String(Date.now()),
  },
  pageExtensions: ["ts", "tsx", "mdx"],
  images: {
    remotePatterns: [
      {
        // Case-study artwork carried over from the design export.
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        // Medium post cover images (see lib/medium.ts).
        protocol: "https",
        hostname: "cdn-images-1.medium.com",
      },
      {
        protocol: "https",
        hostname: "miro.medium.com",
      },
    ],
  },
  // `/<page>.md` serves the Markdown twin of a page (see app/markdown). These
  // run after the filesystem, so the real /pricing.md and /services.md win.
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        { source: "/index.md", destination: "/markdown" },
        { source: "/projects/:slug.md", destination: "/markdown/projects/:slug" },
        { source: "/writing/:slug.md", destination: "/markdown/writing/:slug" },
        { source: "/:page.md", destination: "/markdown/:page" },
      ],
      fallback: [],
    };
  },
  // Content Signals (https://contentsignals.org) as a response header, the
  // channel the spec treats as authoritative. The same policy is in robots.txt
  // and in the <meta name="Content-Signal"> tag in the root layout.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Signal", value: "search=yes, ai-input=yes, ai-train=yes" },
        ],
      },
    ];
  },
  experimental: {
    optimizePackageImports: ["framer-motion"],
    // `experimental.inlineCss` was tried here and reverted: it inlines the
    // whole ~66 KiB stylesheet into every document, which took the home page
    // HTML from 123 KiB to 323 KiB. The browser then has to receive and parse
    // all of that before it can paint, which measured worse across the board
    // (FCP 0.9s -> 1.1s, TBT 30ms -> 80ms, perf 90 -> 89). Keeping the
    // stylesheet as a separate 13 KiB-gzip request is the better trade.
  },
};

export default nextConfig;
