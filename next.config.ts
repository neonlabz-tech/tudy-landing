import type { NextConfig } from "next";

const dev = process.env.NODE_ENV !== "production";
const policy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'" + (dev ? " 'unsafe-eval'" : "") + " https://www.googletagmanager.com",
  "connect-src 'self' https://api.web3forms.com https://*.google-analytics.com https://*.analytics.google.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://*.google-analytics.com",
  "font-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  "form-action 'self'",
].join("; ");

const config: NextConfig = {
  poweredByHeader: false,
  ...(process.env.TUDY_E2E === "true" ? { distDir: ".next-e2e" } : {}),
  turbopack: { root: process.cwd() },
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "Content-Security-Policy", value: policy },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ] }];
  },
  async redirects() {
    return [{ source: "/portal", destination: "/login", permanent: true }];
  },
};
export default config;

