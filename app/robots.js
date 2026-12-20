import { SITE_CONFIG } from "@/lib/siteConfig";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/rules", "/login", "/register"],
        disallow: [
          "/api/",
          "/admin",
          "/dashboard",
          "/game",
          "/extra/",
          "/uploads/",
        ],
      },
    ],
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
    host: SITE_CONFIG.url,
  };
}
