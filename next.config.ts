import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Remote host used for the images supplied for the homepage. Run `node scripts/localize-images.mjs`
    // to download them into public/images and switch to local files, then this block can be removed.
    remotePatterns: [
      { protocol: "https", hostname: "plain-apac-prod-public.komododecks.com", pathname: "/**" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
    ],
  },
  poweredByHeader: false,
};

export default nextConfig;
