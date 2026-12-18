import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Lets phones on the same Wi-Fi open the dev server (e.g. http://192.168.1.8:3000).
  allowedDevOrigins: ["192.168.*.*"],
  cacheComponents: true,
  // Teknologi Konservasi used to be a program category; its parts now live in
  // the "Bidang kerja" section of the home page.
  async redirects() {
    return [
      {
        source: "/program/teknologi-konservasi/:path*",
        destination: "/bidang-kerja/teknologi-konservasi",
        permanent: false,
      },
    ];
  },
  partialPrefetching: true,
  images: {
    // Placeholder photography until NEST's own field photos are available.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/**" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;