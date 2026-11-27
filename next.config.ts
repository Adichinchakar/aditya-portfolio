import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-XSS-Protection", value: "1; mode=block" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 90, 95],
  },
  // Off the site since R1 (2026-11-26). Files kept until deletion is approved.
  // Temporary (307) so the routes can return without cached permanent redirects.
  async redirects() {
    return [
      { source: "/writing", destination: "/", permanent: false },
      { source: "/writing/:slug*", destination: "/", permanent: false },
      { source: "/compatibility", destination: "/", permanent: false },
      { source: "/work/ai-match-engine", destination: "/work", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
