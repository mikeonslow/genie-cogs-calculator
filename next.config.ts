import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/vcon-gpt-calculator',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
