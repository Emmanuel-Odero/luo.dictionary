import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/luo.dictionary",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
