import { MetadataRoute } from "next";

/* Configuration robots.txt — SEO */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://pierre-naturelle-tn.com/sitemap.xml",
  };
}
