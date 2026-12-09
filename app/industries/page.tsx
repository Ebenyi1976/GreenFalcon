import { ButtonLink, PageHeader, Section } from "@/components/ui";
import { dict } from "@/lib/text";
import { industryList } from "@/lib/industries";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("industries", "/industries");

export default function IndustriesPage() {
  const t = dict.industries;

  return (
    <>
      <PageHeader title={t.title} intro={t.intro} />
      {industryList.map(({ key, Icon }, i) => {
        const item = t.items[key];
        const tinted = i % 2 === 1;
        return (
          <Section key={key} id={key} tint={tinted} labelledBy={`${key}-heading`}>
            <div className="grid gap-8 lg:grid-cols-[3fr_2fr] lg:gap-16">
              <div>
                <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand text-white">
                  <Icon className="h-8 w-8" />
                </span>
                <h2 id={`${key}-heading`} className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">{item.name}</h2>
                <p className="mt-3 text-lg text-muted">{item.text}</p>
              </div>
              <div className={`self-center rounded-2xl p-6 ${tinted ? "bg-white" : "bg-tint"}`}>
                <h3 className="font-semibold text-ink">{t.rolesLabel}</h3>
                <ul className="mt-3 space-y-2">
                  {item.roles.map((r) => (
                    <li key={r} className="flex items-start gap-2 text-ink">
                      <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      {r}
                    </li>
                  ))}
                </ul>
                <ButtonLink href="/employers#request" className="mt-6 w-full">{dict.common.requestWorkers}</ButtonLink>
              </div>
            </div>
          </Section>
        );
      })}
    </>
  );
}
