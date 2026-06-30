import { MetadataRoute } from "next";
import { products } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://wacu.rw";
  const now = new Date().toISOString();

  const static_pages = [
    { url: base, lastModified: now, changeFrequency: "daily" as const, priority: 1 },
    { url: `${base}/shop`, lastModified: now, changeFrequency: "daily" as const, priority: 0.9 },
    { url: `${base}/auth/signin`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.3 },
    { url: `${base}/auth/signup`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.3 },
  ];

  const product_pages = products.map((p) => ({
    url: `${base}/shop/${p.collection}/${p.slug}`,
    lastModified: p.createdAt || now,
    changeFrequency: "weekly" as const,
    priority: p.featured ? 0.9 : 0.7,
  }));

  return [...static_pages, ...product_pages];
}
