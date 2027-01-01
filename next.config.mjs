import { securityHeaders } from "./lib/security/headers.mjs";

const isDev = process.env.NODE_ENV !== "production";
const devDistDir = process.env.NEXT_DIST_DIR;
const isWindowsBuildHost = process.platform === "win32";

/** @type {import("next").NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  ...(isDev && devDistDir ? { distDir: devDistDir } : {}),
  ...(isWindowsBuildHost
    ? {
        experimental: {
          // Keep local Windows prerendering within available memory. Vercel's
          // Linux production build retains Next.js's default parallelism.
          cpus: 1,
        },
      }
    : {}),
  async headers() {
    // The claim journey's query string carries a one-time access token; the
    // success page's carries a Stripe session id. Neither should leak via
    // the Referer header if either page ever links out.
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/access/claim",
        headers: [{ key: "Referrer-Policy", value: "no-referrer" }],
      },
      {
        source: "/billing/success",
        headers: [{ key: "Referrer-Policy", value: "no-referrer" }],
      },
    ];
  },
};

export default nextConfig;
