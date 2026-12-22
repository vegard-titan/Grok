import type { MetadataRoute } from "next";
import { EQUIPMENT, GUIDES, INDUSTRIES, LOCATIONS } from "@/lib/content";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPaths = [
    "/",
    "/equipment",
    "/locations",
    "/industries",
    "/pricing",
    "/guides",
    "/quote",
  ];

  const dynamicPaths = [
    ...EQUIPMENT.map((item) => `/equipment/${item.slug}`),
    ...LOCATIONS.map((item) => `/locations/${item.slug}`),
    ...INDUSTRIES.map((item) => `/industries/${item.slug}`),
    ...GUIDES.map((item) => `/guides/${item.slug}`),
  ];

  return [...staticPaths, ...dynamicPaths].map((path) => ({
    url: `${SITE.url}${path === "/" ? "" : path}`,
    lastModified: now,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.split("/").length > 2 ? 0.7 : 0.8,
  }));
}
