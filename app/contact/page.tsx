import { ContactForm } from "@/components/Forms";
import { ChatIcon, ClockIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/Icons";
import { Container, H2, PageHeader } from "@/components/ui";
import { dict } from "@/lib/text";
import { pageMetadata } from "@/lib/seo";
import { fullAddress, mapEmbedUrl, mapLinkUrl, site } from "@/lib/site";

export const metadata = pageMetadata("contact", "/contact");

export default function ContactPage() {
  const t = dict.contact;
  const c = dict.common;

  return (
    <>
      <PageHeader title={t.title} intro={t.intro} />
      <section className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <PhoneIcon className="mt-1 h-6 w-6 shrink-0 text-brand" />
                <div>
                  <p className="font-semibold">{c.phone}</p>
                  <a href={site.phoneHref} className="text-2xl font-bold text-brand hover:underline">{site.phoneDisplay}</a>
                </div>
              </li>
              {site.email && (
                <li className="flex gap-4">
                  <MailIcon className="mt-1 h-6 w-6 shrink-0 text-brand" />
                  <div>
                    <p className="font-semibold">{c.email}</p>
                    <a href={`mailto:${site.email}`} className="text-brand hover:underline">{site.email}</a>
                  </div>
                </li>
              )}
              <li className="flex gap-4">
                <PinIcon className="mt-1 h-6 w-6 shrink-0 text-brand" />
                <div>
                  <p className="font-semibold">{c.address}</p>
                  <p>{fullAddress}</p>
                  <a href={mapLinkUrl} target="_blank" rel="noopener" className="font-semibold text-brand hover:underline">{c.getDirections} →</a>
                </div>
              </li>
              <li className="flex gap-4">
                <ClockIcon className="mt-1 h-6 w-6 shrink-0 text-brand" />
                <div>
                  <p className="font-semibold">{c.hours}</p>
                  <p>{c.hoursShort}</p>
                </div>
              </li>
            </ul>

            {/* TODO: add number — set `whatsapp` in lib/site.ts and this button appears automatically. */}
            {site.whatsapp && (
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener"
                className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-lg border-2 border-brand px-6 py-3 font-semibold text-brand hover:bg-tint"
              >
                <ChatIcon className="h-5 w-5" /> {c.whatsapp}
              </a>
            )}

            <iframe
              src={mapEmbedUrl}
              title={c.mapTitle}
              className="mt-10 h-80 w-full rounded-2xl border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div>
            <H2>{t.formTitle}</H2>
            <p className="mt-3 text-muted">{t.formIntro}</p>
            <div className="mt-8">
              <ContactForm dict={{ forms: dict.forms, industries: dict.industries }} />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
