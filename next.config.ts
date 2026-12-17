import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server in .next/standalone for the Docker image (see Dockerfile).
  output: "standalone",
  redirects() {
    // The privacy policy used to live at /ochrana-osobnich-udaju.
    return [{ source: "/ochrana-osobnich-udaju", destination: "/privacy-policy", permanent: true }];
  },
};

export default nextConfig;
