import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getDict } from "@/lib/i18n";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: getDict("cs").meta.ogTitle,
    short_name: site.name,
    description: getDict("cs").meta.ogDescription,
    start_url: "/",
    display: "browser",
    background_color: "#FCFAF8",
    theme_color: "#FCFAF8",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
