import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  // Lets phones/tablets on the same Wi-Fi open `npm run dev` (e.g. http://192.168.1.31:3000).
  // Only affects development; ignored in production builds.
  allowedDevOrigins: ["192.168.1.31", "192.168.1.*"],
};

export default nextConfig;
