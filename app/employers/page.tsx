import Image from "next/image";
import Link from "next/link";
import { EmployerForm } from "@/components/Forms";
import { CheckIcon, PhoneIcon } from "@/components/Icons";
import { Container, H2, PageHeader, Section } from "@/components/ui";
import { dict } from "@/lib/text";
import { industryList } from "@/lib/industries";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata("employers", "/employers");

export default function EmployersPage() {
  const t = dict.employers;

  return (
    <>
      <PageHeader title={t.title} intro={t.intro} />

      <Section labelledBy="types-heading">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <H2 id="types-heading">{t.typesTitle}</H2>
            {/* TODO: confirm whether Direct Hire (permanent placement) is offered. If yes, add it to "employers.types" in both language files. */}
            <ul className="mt-8 space-y-5">
              {t.types.map((type) => (
                <li key={type.title} className="rounded-2xl border border-line p-6">
                  <h3 className="text-lg font-bold text-brand">{type.title}</h3>
                  <p className="mt-1 text-muted">{type.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
            <Image
              src="/images/employers.jpg"
              alt={t.photo}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[70%_center]"
            />
          </div>
        </div>
      </Section>

      <Section tint labelledBy="handle-heading">
        <H2 id="handle-heading">{t.handleTitle}</H2>
        {/* TODO: confirm each item (recruiting, screening, payroll, replacements) matches how you work. */}
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.handle.map((h) => (
            <li key={h.title} className="rounded-2xl bg-white p-6">
              <CheckIcon className="h-7 w-7 text-brand" />
              <h3 className="mt-3 text-lg font-bold text-ink">{h.title}</h3>
              <p className="mt-1 text-muted">{h.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <h3 className="font-semibold text-ink">{t.industriesTitle}</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {industryList.map(({ key }) => (
              <li key={key}>
                <Link href={`/industries#${key}`} className="inline-block rounded-full bg-white px-4 py-2 text-sm font-medium text-brand hover:bg-brand hover:text-white">
                  {dict.industries.items[key].name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <section id="request" aria-labelledby="request-heading" className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <H2 id="request-heading">{t.formTitle}</H2>
          <p className="mt-3 text-lg text-muted">{t.formIntro}</p>
          <a href={site.phoneHref} className="mt-3 inline-flex items-center gap-2 text-lg font-semibold text-brand hover:underline">
            <PhoneIcon className="h-5 w-5" /> {site.phoneDisplay}
          </a>
          <div className="mt-8">
            <EmployerForm dict={{ forms: dict.forms, industries: dict.industries }} />
          </div>
        </Container>
      </section>
    </>
  );
}
