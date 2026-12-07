import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Sites that next/image is allowed to load images from.
    remotePatterns: [
      { protocol: "https", hostname: "image.tmdb.org" },
      { protocol: "https", hostname: "www.themoviedb.org" },
    ],
  },
};

export default nextConfig;
