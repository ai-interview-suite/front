import type { NextConfig } from "next";

const apiUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!apiUrl) {
  throw new Error(
    "Backend URL is not configured: set NEXT_PUBLIC_API_BASE_URL in .env.local."
  );
}

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    agentUpgrade: "security",
    // The /api rewrite gives up after 30 s by default and returns a 500.
    // Starting an interview (question generation) and submitting it (AI
    // evaluation) can take longer, so allow up to 2 minutes.
    proxyTimeout: 120_000,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // The browser calls the API through this app (/api/* -> API), so the API's
  // session cookies belong to this site rather than to the API's domain.
  async rewrites() {
    return [
      // The API defines the interview list with a trailing slash.
      { source: "/api/interview", destination: `${apiUrl}/interview/` },
      { source: "/api/:path*", destination: `${apiUrl}/:path*` },
    ];
  },
};

export default nextConfig;
