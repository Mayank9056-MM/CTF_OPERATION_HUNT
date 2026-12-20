import { SITE_CONFIG } from "@/lib/siteConfig";

export default function manifest() {
  return {
    name: SITE_CONFIG.fullTitle,
    short_name: SITE_CONFIG.shortName,
    description: SITE_CONFIG.description,
    start_url: "/",
    display: "standalone",
    background_color: "#020617",
    theme_color: "#22c55e",
    orientation: "portrait-primary",
    categories: ["education", "games", "security"],
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
