const isDev = process.env.NODE_ENV !== "production";

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  [
    "script-src 'self' 'unsafe-inline'",
    isDev ? "'unsafe-eval'" : "",
    "https://www.googletagmanager.com",
    "https://www.google-analytics.com",
    "https://connect.facebook.net",
    "https://embed.tawk.to",
    "https://*.tawk.to",
    "https://apis.google.com",
    "https://www.gstatic.com",
    "https://www.google.com",
  ].filter(Boolean).join(" "),
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://embed.tawk.to https://*.tawk.to",
  "font-src 'self' data: https://fonts.gstatic.com https://embed.tawk.to https://*.tawk.to",
  [
    "img-src 'self' data: blob:",
    "https://www.google-analytics.com",
    "https://www.googletagmanager.com",
    "https://www.facebook.com",
    "https://*.facebook.com",
    "https://*.tawk.to",
    "https://*.googleusercontent.com",
    "https://firebasestorage.googleapis.com",
  ].join(" "),
  [
    "connect-src 'self'",
    isDev ? "ws: wss:" : "",
    "https://*.googleapis.com",
    "https://*.firebaseio.com",
    "wss://*.firebaseio.com",
    "https://*.firebaseapp.com",
    "https://api-eu.mixpanel.com",
    "https://*.mixpanel.com",
    "https://www.google-analytics.com",
    "https://*.google-analytics.com",
    "https://*.analytics.google.com",
    "https://www.googletagmanager.com",
    "https://www.facebook.com",
    "https://connect.facebook.net",
    "https://*.tawk.to",
    "wss://*.tawk.to",
  ].filter(Boolean).join(" "),
  "frame-src 'self' https://www.googletagmanager.com https://*.tawk.to https://*.firebaseapp.com https://accounts.google.com https://*.google.com",
  "worker-src 'self' blob:",
  "media-src 'self' blob: https://*.tawk.to",
].join("; ");

export const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
  // Next.js injects inline bootstrap scripts, and the app also uses inline
  // analytics snippets. Report-Only lets us tighten this after observing
  // production traffic without breaking checkout, auth, or chat.
  { key: "Content-Security-Policy-Report-Only", value: contentSecurityPolicy },
];
