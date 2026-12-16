import tips from "@/content/tips.json";

export type TipSection = { h: string; p?: string[]; list?: string[] };
export type Tip = {
  slug: string;
  audience: "seekers" | "employers";
  date: string;
  title: string;
  description: string;
  summary: string;
  sections: TipSection[];
};

export const tipsText = tips;
export const tipList = tips.articles as Tip[];

export function getTip(slug: string) {
  return tipList.find((a) => a.slug === slug);
}

/** Rough reading time (about 200 words per minute). */
export function minutesToRead(tip: Tip) {
  const words = tip.sections
    .flatMap((s) => [s.h, ...(s.p ?? []), ...(s.list ?? [])])
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

/** "2026-12-16" → "December 16, 2026" */
export function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}
