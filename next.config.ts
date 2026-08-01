import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A lockfile in the home directory otherwise wins the root inference.
  turbopack: { root: __dirname },
  // Static HTML export — deployed to Firebase Hosting on GCP.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
