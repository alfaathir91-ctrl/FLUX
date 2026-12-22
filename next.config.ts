import type { NextConfig } from "next";

if (process.env.NODE_ENV === "production" && !process.env.NEXT_PUBLIC_SITE_URL) {
  console.warn("NEXT_PUBLIC_SITE_URL is not set, so canonical and share links will point to localhost.");
}

const nextConfig: NextConfig = {
  // The whole site is prerendered into /out, which Cloudflare serves as static files.
  output: "export",
  // Resizing on request needs a server, so images are served as they are in /public.
  images: { unoptimized: true },
};

export default nextConfig;
