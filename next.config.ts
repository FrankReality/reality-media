import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },
  // For static export (Hostinger shared): use output: "export"
  // For Node.js hosting (Vercel/VPS): omit or use "standalone"
  output: process.env.BUILD_STANDALONE === "true" ? "standalone" : undefined,
  compress: true,
  productionBrowserSourceMaps: false,
};

export default nextConfig;
