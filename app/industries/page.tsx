import { ButtonLink, PageHeader, PhotoPlaceholder, Section } from "@/components/ui";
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
        return (
          <Section key={key} id={key} tint={i % 2 === 1} labelledBy={`${key}-heading`}>
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand text-white">
                  <Icon className="h-8 w-8" />
                </span>
                <h2 id={`${key}-heading`} className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">{item.name}</h2>
                <p className="mt-3 text-lg text-muted">{item.text}</p>
                <h3 className="mt-6 font-semibold text-ink">{t.rolesLabel}</h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {item.roles.map((r) => (
                    <li key={r} className={`rounded-full px-3 py-1.5 text-sm font-medium ${i % 2 === 1 ? "bg-white" : "bg-tint"} text-brand`}>{r}</li>
                  ))}
                </ul>
                <ButtonLink href={"/employers#request"} className="mt-8">{dict.common.requestWorkers}</ButtonLink>
              </div>
              <PhotoPlaceholder label={item.photo} placeholderText={dict.common.photoPlaceholder} className={`aspect-[4/3] w-full ${i % 2 === 1 ? "bg-white" : ""}`} />
            </div>
          </Section>
        );
      })}
    </>
  );
}
