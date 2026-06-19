import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Add entries here when project.image uses an external URL, e.g.:
      // { protocol: "https", hostname: "cdn.example.com" },
    ],
  },
};

export default nextConfig;
