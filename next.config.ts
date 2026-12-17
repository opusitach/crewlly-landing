import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server in .next/standalone for the Docker image (see Dockerfile).
  output: "standalone",
  // Dev only: lets a phone on the same network (Wi-Fi or a phone hotspot) open `next dev` by the Mac's LAN address.
  // Without it Next blocks its dev scripts for any origin but localhost, the page never hydrates and nothing animates.
  allowedDevOrigins: ["192.168.*.*", "172.*.*.*", "10.*.*.*", "*.local"],
  redirects() {
    // The privacy policy used to live at /ochrana-osobnich-udaju.
    return [{ source: "/ochrana-osobnich-udaju", destination: "/privacy-policy", permanent: true }];
  },
};

export default nextConfig;
