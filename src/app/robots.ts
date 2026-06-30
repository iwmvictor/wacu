import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/shop", "/shop/"],
        disallow: ["/admin/", "/api/", "/account/", "/checkout", "/cart"],
      },
      {
        // Give AI crawlers full access to public content for AEO
        userAgent: ["GPTBot", "Claude-Web", "PerplexityBot", "YouBot", "anthropic-ai"],
        allow: ["/", "/shop", "/shop/"],
        disallow: ["/admin/", "/api/", "/account/", "/checkout"],
      },
    ],
    sitemap: "https://wacu.rw/sitemap.xml",
    host: "https://wacu.rw",
  };
}
