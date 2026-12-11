import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"], qualities: [60, 75, 80, 85, 90] },
  poweredByHeader: false,
  compress: true,
  reactStrictMode: true
};

export default nextConfig;
