import Image from "next/image";
import { PhoneIcon } from "@/components/Icons";
import { ButtonLink, H2, PageHeader, Section } from "@/components/ui";
import { site } from "@/lib/site";
import { dict } from "@/lib/text";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("about", "/about");

export default function AboutPage() {
  const t = dict.about;

  return (
    <>
      <PageHeader title={t.title} intro={t.intro} />
      <Section labelledBy="story-heading">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <H2 id="story-heading">{t.storyTitle}</H2>
            <div className="mt-6 space-y-4 text-lg text-muted">
              {t.story.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
            <Image
              src="/images/about.jpg"
              alt={t.officePhoto}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      <Section tint labelledBy="values-heading">
        <H2 id="values-heading">{t.valuesTitle}</H2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {t.values.map((v) => (
            <div key={v.title} className="rounded-2xl bg-white p-6">
              <h3 className="text-lg font-bold text-brand">{v.title}</h3>
              <p className="mt-2 text-muted">{v.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Owner note section removed for now. The text is still saved in content/text.json
          ("about.ownerTitle", "ownerNote", "ownerName") — ask to add it back with a photo. */}
      <Section labelledBy="about-cta-heading" className="text-center">
        <H2 id="about-cta-heading">{dict.home.ctaTitle}</H2>
        <p className="mt-3 text-lg text-muted">{dict.home.ctaText}</p>
        <a href={site.phoneHref} className="mt-4 inline-flex items-center gap-2 text-2xl font-bold text-brand hover:underline">
          <PhoneIcon className="h-6 w-6" /> {site.phoneDisplay}
        </a>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/employers">{dict.common.needWorkers}</ButtonLink>
          <ButtonLink href="/jobs" variant="secondary">{dict.common.lookingForWork}</ButtonLink>
        </div>
      </Section>
    </>
  );
}
