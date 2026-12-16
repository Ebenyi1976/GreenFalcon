import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon, CheckIcon, PhoneIcon } from "@/components/Icons";
import { ButtonLink, Container } from "@/components/ui";
import { dict } from "@/lib/text";
import { site } from "@/lib/site";
import { formatDate, getTip, minutesToRead, tipList, tipsText as t } from "@/lib/tips";

export const dynamicParams = false;

export function generateStaticParams() {
  return tipList.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getTip(slug);
  if (!a) return {};
  const title = `${a.title} | ${site.name}`;
  const path = `/tips/${a.slug}`;
  return {
    title,
    description: a.description,
    alternates: { canonical: path },
    openGraph: { title, description: a.description, url: path, siteName: site.name, locale: "en_US", type: "article", publishedTime: a.date },
    twitter: { card: "summary_large_image", title, description: a.description },
  };
}

export default async function TipPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getTip(slug);
  if (!a) notFound();

  const forSeekers = a.audience === "seekers";
  const url = `${site.url}/tips/${a.slug}`;

  // Article + breadcrumb structured data (helps Google and AI tools understand the page)
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: a.title,
      description: a.description,
      datePublished: a.date,
      dateModified: a.date,
      mainEntityOfPage: url,
      url,
      inLanguage: "en-US",
      image: `${site.url}/opengraph-image`,
      author: { "@type": "Organization", "@id": `${site.url}/#business`, name: site.legalName, url: site.url },
      publisher: { "@type": "Organization", "@id": `${site.url}/#business`, name: site.legalName, logo: { "@type": "ImageObject", url: `${site.url}/logo.png` } },
      about: forSeekers ? "Finding temporary work in Southeast Los Angeles" : "Temporary staffing for businesses in Southeast Los Angeles",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: dict.nav.home, item: site.url },
        { "@type": "ListItem", position: 2, name: dict.nav.tips, item: `${site.url}/tips` },
        { "@type": "ListItem", position: 3, name: a.title, item: url },
      ],
    },
  ];

  const related = tipList.filter((x) => x.audience === a.audience && x.slug !== a.slug);

  return (
    <>
      <div className="border-b border-line bg-tint">
        <Container className="py-12 sm:py-16">
          <nav aria-label="Breadcrumb" className="text-sm">
            <Link href="/tips" className="inline-flex items-center gap-1 font-semibold text-brand hover:underline">
              <ArrowIcon className="h-4 w-4 rotate-180" /> {t.backToTips}
            </Link>
          </nav>
          <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-brand">
            {forSeekers ? t.seekersTitle : t.employersTitle}
          </p>
          <h1 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight text-ink sm:text-5xl">{a.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">{a.summary}</p>
          <p className="mt-4 text-sm text-muted">
            {t.published} <time dateTime={a.date}>{formatDate(a.date)}</time> · {minutesToRead(a)} {t.minRead}
          </p>
        </Container>
      </div>

      <article className="py-12 sm:py-16">
        <Container>
          <div className="max-w-2xl">
            {a.sections.map((s) => (
              <section key={s.h} className="mt-10 first:mt-0">
                <h2 className="text-2xl font-bold tracking-tight text-ink">{s.h}</h2>
                {s.p?.map((p) => (
                  <p key={p} className="mt-3 text-lg leading-relaxed text-ink/90">{p}</p>
                ))}
                {s.list && (
                  <ul className="mt-4 space-y-2">
                    {s.list.map((li) => (
                      <li key={li} className="flex gap-3 text-lg text-ink/90">
                        <CheckIcon className="mt-1.5 h-4 w-4 shrink-0 text-brand" /> {li}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Call to action */}
            <aside className="mt-14 rounded-2xl bg-tint p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-ink">{forSeekers ? t.seekersCtaTitle : t.employersCtaTitle}</h2>
              <p className="mt-2 text-lg text-muted">{forSeekers ? t.seekersCtaText : t.employersCtaText}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink href={forSeekers ? "/jobs#apply" : "/employers#request"}>
                  {forSeekers ? dict.common.lookingForWork : dict.common.needWorkers}
                </ButtonLink>
                <a href={site.phoneHref} className="inline-flex items-center gap-2 font-semibold text-brand hover:underline sm:ml-3">
                  <PhoneIcon className="h-5 w-5" /> {site.phoneDisplay}
                </a>
              </div>
            </aside>
          </div>

          {related.length > 0 && (
            <div className="mt-16 border-t border-line pt-10">
              <h2 className="text-xl font-bold text-ink">{forSeekers ? t.seekersTitle : t.employersTitle}</h2>
              <ul className="mt-5 grid gap-4 md:grid-cols-2">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/tips/${r.slug}`} className="group flex items-center justify-between gap-4 rounded-2xl border border-line p-5 hover:border-brand">
                      <span className="font-semibold text-ink group-hover:text-brand">{r.title}</span>
                      <ArrowIcon className="h-5 w-5 shrink-0 text-brand" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </article>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
    </>
  );
}
