import { H2, PageHeader, Section } from "@/components/ui";
import { dict } from "@/lib/text";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata("faq", "/faq");

// TODO: confirm these answers match your policies before launch:
//  Employers #1 (how fast), #3 (who pays / one invoice), #4 (replacement), #5 (temp-to-hire terms)
//  Job seekers #4 (how workers get paid)

export default function FaqPage() {
  const t = dict.faq;
  const groups = [
    { id: "employers", title: t.employersTitle, items: t.employers },
    { id: "job-seekers", title: t.seekersTitle, items: t.seekers },
  ];

  // FAQ structured data (helps Google show answers in search)
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: groups.flatMap((g) =>
      g.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
    ),
  };

  return (
    <>
      <PageHeader title={t.title} intro={t.intro} />
      {groups.map((g, gi) => (
        <Section key={g.id} id={g.id} tint={gi === 1} labelledBy={`${g.id}-heading`}>
          <H2 id={`${g.id}-heading`}>{g.title}</H2>
          <div className="mt-8 divide-y divide-line rounded-2xl border border-line bg-white">
            {g.items.map((item) => (
              <details key={item.q} className="group p-5 sm:p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-ink">
                  {item.q}
                  <span aria-hidden className="text-2xl text-brand transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </Section>
      ))}
      <Section>
        <p className="text-center text-lg">
          {t.intro.split(site.phoneDisplay)[0]}
          <a href={site.phoneHref} className="font-bold text-brand hover:underline">{site.phoneDisplay}</a>
        </p>
      </Section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
