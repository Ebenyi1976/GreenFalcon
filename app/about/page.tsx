import Image from "next/image";
import { ButtonLink, H2, PageHeader, PhotoPlaceholder, Section } from "@/components/ui";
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

      {/* [PLACEHOLDER] Owner note and photo — edit "about.ownerNote" / "about.ownerName" in content/text.json */}
      <Section labelledBy="owner-heading">
        <div className="grid gap-10 md:grid-cols-[280px_1fr] md:items-center">
          <PhotoPlaceholder label={t.ownerPhoto} placeholderText={dict.common.photoPlaceholder} className="aspect-square w-full max-w-[280px]" />
          <div>
            <H2 id="owner-heading">{t.ownerTitle}</H2>
            <blockquote className="mt-4 border-l-4 border-brand pl-5 text-lg text-ink">{t.ownerNote}</blockquote>
            <p className="mt-3 font-semibold text-muted">{t.ownerName}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={"/employers"}>{dict.common.needWorkers}</ButtonLink>
              <ButtonLink href={"/jobs"} variant="secondary">{dict.common.lookingForWork}</ButtonLink>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
