import type { Metadata } from "next";
import { dict } from "@/lib/text";
import { site } from "@/lib/site";

type PageKey = keyof typeof dict.meta;

/** Title, description, canonical URL and link-preview info for one page. */
export function pageMetadata(page: PageKey, path: string): Metadata {
  const meta = dict.meta[page];
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: path },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: path,
      siteName: site.name,
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
  };
}
