import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const paths = ["", "/employers", "/jobs", "/industries", "/about", "/faq", "/contact", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({
      url: `${site.url}${p}`,
      lastModified: new Date(),
      changeFrequency: p === "/jobs" ? ("weekly" as const) : ("monthly" as const),
      priority: p === "" ? 1 : p === "/privacy" || p === "/terms" ? 0.3 : 0.8,
  }));
}
