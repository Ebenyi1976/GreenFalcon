import Image from "next/image";
import Link from "next/link";
import { ArrowIcon, CheckIcon, PhoneIcon } from "@/components/Icons";
import { ButtonLink, Container, H2, Section } from "@/components/ui";
import { dict } from "@/lib/text";
import { industryList } from "@/lib/industries";
import { pageMetadata } from "@/lib/seo";
import { mapEmbedUrl, site } from "@/lib/site";

export const metadata = pageMetadata("home", "/");

export default function HomePage() {
  const t = dict.home;
  const c = dict.common;

  return (
    <>
      {/* 1. Hero */}
      <section className="bg-white">
        <Container className="grid items-center gap-10 py-12 sm:py-20 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
              {t.heroTitle}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted sm:text-xl">{t.heroSubtitle}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={"/employers"} className="text-lg">
                {c.needWorkers}
              </ButtonLink>
              <ButtonLink href={"/jobs"} variant="secondary" className="text-lg">
                {c.lookingForWork}
              </ButtonLink>
            </div>
            <a href={site.phoneHref} className="mt-6 inline-flex items-center gap-2 font-semibold text-brand hover:underline">
              <PhoneIcon className="h-5 w-5" /> {c.callUs}: {site.phoneDisplay}
            </a>
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
            <Image
              src="/images/home-hero.jpg"
              alt={t.heroPhoto}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      {/* 2. Trust strip */}
      <div className="bg-brand text-white">
        <Container>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-3 py-5 text-center text-sm font-semibold sm:text-base md:flex md:justify-between">
            {t.trust.map((item) => (
              <li key={item} className="flex items-center justify-center gap-2">
                <CheckIcon className="h-4 w-4 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </div>

      {/* 3. Industries */}
      <Section labelledBy="industries-heading">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <H2 id="industries-heading">{t.industriesTitle}</H2>
            <p className="mt-3 text-lg text-muted">{t.industriesIntro}</p>
          </div>
          <Link href={"/industries"} className="inline-flex items-center gap-2 font-semibold text-brand hover:underline">
            {t.industriesLink} <ArrowIcon className="h-5 w-5" />
          </Link>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industryList.map(({ key, Icon }) => {
            const item = dict.industries.items[key];
            return (
              <li key={key}>
                <Link
                  href={`/industries#${key}`}
                  className="group flex h-full gap-4 rounded-2xl border border-line p-6 transition-colors hover:border-brand hover:bg-tint"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-tint text-brand group-hover:bg-white">
                    <Icon className="h-7 w-7" />
                  </span>
                  <span>
                    <span className="block text-lg font-semibold text-ink">{item.name}</span>
                    <span className="mt-1 block text-muted">{item.short}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* 4. How it works */}
      <Section tint labelledBy="how-heading">
        <H2 id="how-heading">{t.howTitle}</H2>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {[
            { title: t.howEmployersTitle, steps: t.howEmployersSteps, cta: c.needWorkers, href: "/employers" },
            { title: t.howSeekersTitle, steps: t.howSeekersSteps, cta: c.lookingForWork, href: "/jobs" },
          ].map((track) => (
            <div key={track.title} className="rounded-2xl bg-white p-6 sm:p-8">
              <h3 className="text-xl font-bold text-brand">{track.title}</h3>
              <ol className="mt-6 space-y-6">
                {track.steps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand font-bold text-white" aria-hidden>
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-ink">{s.title}</p>
                      <p className="mt-1 text-muted">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Link href={track.href} className="mt-8 inline-flex items-center gap-2 font-semibold text-brand hover:underline">
                {track.cta} <ArrowIcon className="h-5 w-5" />
              </Link>
            </div>
          ))}
        </div>
      </Section>

      {/* 5. Why a local agency */}
      <Section labelledBy="why-heading">
        <H2 id="why-heading">{t.whyTitle}</H2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {t.whyPoints.map((p) => (
            <div key={p.title} className="border-l-4 border-brand pl-5">
              <h3 className="text-lg font-bold text-ink">{p.title}</h3>
              <p className="mt-2 text-muted">{p.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 6. Service area */}
      <Section tint labelledBy="area-heading">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <H2 id="area-heading">{t.areaTitle}</H2>
            <p className="mt-3 text-lg text-muted">{t.areaIntro}</p>
            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3">
              {site.serviceArea.map((city) => (
                <li key={city} className="flex items-center gap-2 font-medium">
                  <CheckIcon className="h-4 w-4 text-brand" /> {city}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-muted">{t.areaMore}</p>
          </div>
          <iframe
            src={mapEmbedUrl}
            title={c.mapTitle}
            className="h-72 w-full rounded-2xl border-0 lg:h-full lg:min-h-72"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </Section>

      {/* 7. Final call to action — light style so it stands apart from the green footer */}
      <section aria-labelledby="cta-heading" className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 rounded-3xl border border-line p-8 shadow-sm sm:p-12 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <h2 id="cta-heading" className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">{t.ctaTitle}</h2>
              <p className="mt-3 text-lg text-muted">{t.ctaText}</p>
              <a href={site.phoneHref} className="mt-6 inline-flex items-center gap-3 text-3xl font-bold text-brand hover:underline">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-tint">
                  <PhoneIcon className="h-6 w-6" />
                </span>
                {site.phoneDisplay}
              </a>
              <p className="mt-2 text-muted">{c.hoursShort}</p>
            </div>
            <div className="grid gap-4">
              {[
                { href: "/employers", title: c.needWorkers, text: t.ctaEmployersText },
                { href: "/jobs", title: c.lookingForWork, text: t.ctaSeekersText },
              ].map((o) => (
                <Link
                  key={o.href}
                  href={o.href}
                  className="group flex items-center justify-between gap-4 rounded-2xl bg-tint p-6 transition hover:bg-brand hover:text-white focus-visible:bg-brand focus-visible:text-white"
                >
                  <span>
                    <span className="block text-xl font-bold text-brand group-hover:text-white group-focus-visible:text-white">{o.title}</span>
                    <span className="mt-1 block text-muted group-hover:text-white/90 group-focus-visible:text-white/90">{o.text}</span>
                  </span>
                  <ArrowIcon className="h-6 w-6 shrink-0 text-brand transition group-hover:translate-x-1 group-hover:text-white group-focus-visible:text-white" />
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
