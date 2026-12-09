import Image from "next/image";
import Link from "next/link";
import jobsData from "@/content/jobs.json";
import { ApplyForm } from "@/components/Forms";
import { CheckIcon, PinIcon } from "@/components/Icons";
import { ButtonLink, Container, H2, PageHeader, Section } from "@/components/ui";
import { dict } from "@/lib/text";
import { industryList } from "@/lib/industries";
import { pageMetadata } from "@/lib/seo";
import { fullAddress } from "@/lib/site";

export const metadata = pageMetadata("jobs", "/jobs");

export default function JobsPage() {
  const t = dict.jobs;
  const openJobs = jobsData.jobs.filter((j) => j.active);

  return (
    <>
      <PageHeader title={t.title} intro={t.intro} />
      <div className="border-b border-line">
        <Container className="flex flex-col gap-3 py-6 sm:flex-row">
          <ButtonLink href="#apply">{dict.common.applyNow}</ButtonLink>
          <p className="flex items-center gap-2 font-semibold text-brand">
            <CheckIcon className="h-5 w-5" /> {t.free}
          </p>
        </Container>
      </div>

      {/* Open positions (edit content/jobs.json) */}
      <Section labelledBy="open-heading">
        <H2 id="open-heading">{t.openTitle}</H2>
        {openJobs.length === 0 ? (
          <p className="mt-6 rounded-2xl bg-tint p-6 text-lg text-ink">{t.openEmpty}</p>
        ) : (
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {openJobs.map((job) => (
              <li key={job.id} className="flex flex-col rounded-2xl border border-line p-6">
                <h3 className="text-xl font-bold text-ink">{job.title}</h3>
                <dl className="mt-3 grid gap-1 text-sm">
                  <div className="flex gap-2"><dt className="font-semibold">{t.location}:</dt><dd>{job.city}</dd></div>
                  <div className="flex gap-2"><dt className="font-semibold">{t.pay}:</dt><dd>{job.pay}</dd></div>
                  <div className="flex gap-2"><dt className="font-semibold">{t.shift}:</dt><dd>{job.shift}</dd></div>
                </dl>
                <p className="mt-3 flex-1 text-muted">{job.description}</p>
                <Link href="#apply" className="mt-4 font-semibold text-brand hover:underline">{dict.common.applyNow} →</Link>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section tint labelledBy="types-heading">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <H2 id="types-heading">{t.typesTitle}</H2>
            <ul className="mt-6 grid gap-3">
              {industryList.map(({ key, Icon }) => (
                <li key={key} className="flex items-center gap-4 rounded-xl bg-white p-4">
                  <Icon className="h-7 w-7 shrink-0 text-brand" />
                  <span>
                    <span className="block font-semibold">{dict.industries.items[key].name}</span>
                    <span className="block text-sm text-muted">{dict.industries.items[key].short}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
              <Image
                src="/images/find-work.jpg"
                alt={t.photo}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-[60%_center]"
              />
            </div>
            <div className="rounded-2xl bg-white p-6">
              <h3 className="text-xl font-bold text-ink">{t.bringTitle}</h3>
              <p className="mt-2 text-muted">{t.bringIntro}</p>
              <ul className="mt-3 space-y-2">
                {t.bringItems.map((item) => (
                  <li key={item} className="flex gap-2"><CheckIcon className="mt-1 h-5 w-5 shrink-0 text-brand" />{item}</li>
                ))}
              </ul>
              <p className="mt-4 flex gap-2 text-sm text-muted"><PinIcon className="h-5 w-5 shrink-0 text-brand" />{fullAddress} · {dict.common.hoursShort}</p>
              <p className="mt-4 rounded-lg bg-tint p-3 text-sm text-ink">{t.bringNote}</p>
            </div>
          </div>
        </div>
      </Section>

      <section id="apply" aria-labelledby="apply-heading" className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <H2 id="apply-heading">{t.applyTitle}</H2>
          <p className="mt-3 text-lg text-muted">{t.applyIntro}</p>
          <div className="mt-8">
            <ApplyForm dict={{ forms: dict.forms, industries: dict.industries }} />
          </div>
        </Container>
      </section>
    </>
  );
}
