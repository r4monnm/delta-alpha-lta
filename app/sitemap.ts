import type { MetadataRoute } from "next";
import aboutPages from "@/data/about.json";
import galleries from "@/data/galleries.json";
import { lines } from "@/lib/content";
import { siteUrl } from "@/lib/url";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about",
    ...aboutPages.map((p) => p.href),
    "/sisters",
    ...lines.map((l) => `/sisters/${l.slug}`),
    "/sisters/sister-spotlight",
    ...Object.keys(galleries).map((g) => `/media/${g}`),
    "/media/videos",
    "/contact",
  ];
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
