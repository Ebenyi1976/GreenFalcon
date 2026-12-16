import Link from "next/link";
import { ArrowIcon } from "@/components/Icons";
import { H2, PageHeader, Section } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { minutesToRead, tipList, tipsText as t } from "@/lib/tips";

export const metadata = pageMetadata("tips", "/tips");

export default function TipsPage() {
  const groups = [
    { id: "job-seekers", title: t.seekersTitle, items: tipList.filter((a) => a.audience === "seekers") },
    { id: "employers", title: t.employersTitle, items: tipList.filter((a) => a.audience === "employers") },
  ];

  return (
    <>
      <PageHeader title={t.title} intro={t.intro} />
      {groups.map((g, gi) => (
        <Section key={g.id} id={g.id} tint={gi === 1} labelledBy={`${g.id}-heading`}>
          <H2 id={`${g.id}-heading`}>{g.title}</H2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {g.items.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/tips/${a.slug}`}
                  className={`group flex h-full flex-col rounded-2xl border border-line p-6 transition hover:border-brand hover:shadow-sm bg-white`}
                >
                  <h3 className="text-lg font-bold text-ink group-hover:text-brand">{a.title}</h3>
                  <p className="mt-2 flex-1 text-muted">{a.summary}</p>
                  <span className="mt-5 inline-flex items-center gap-2 font-semibold text-brand">
                    {t.readMore} <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                  <span className="mt-2 text-sm text-muted">{minutesToRead(a)} {t.minRead}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ))}
    </>
  );
}
