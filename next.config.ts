import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@microsoft/copilot-sdk"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;