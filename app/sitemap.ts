import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { tipList } from "@/lib/tips";

const paths = ["", "/employers", "/jobs", "/industries", "/about", "/faq", "/tips", "/contact", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = paths.map((p) => ({
      url: `${site.url}${p}`,
      lastModified: new Date(),
      changeFrequency: p === "/jobs" ? ("weekly" as const) : ("monthly" as const),
      priority: p === "" ? 1 : p === "/privacy" || p === "/terms" ? 0.3 : 0.8,
  }));
  const tips = tipList.map((a) => ({
    url: `${site.url}/tips/${a.slug}`,
    lastModified: new Date(`${a.date}T12:00:00`),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));
  return [...pages, ...tips];
}
