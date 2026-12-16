import Image from "next/image";
import Link from "next/link";
import { FacebookIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon, ClockIcon } from "@/components/Icons";
import type { Dictionary } from "@/lib/text";
import { fullAddress, mapLinkUrl, site } from "@/lib/site";

export default function Footer({ dict }: { dict: Dictionary }) {
  const year = new Date().getFullYear();
  const t = dict.footer;
  const links = [
    { href: "/employers", label: dict.nav.employers },
    { href: "/jobs", label: dict.nav.jobs },
    { href: "/industries", label: dict.nav.industries },
    { href: "/about", label: dict.nav.about },
    { href: "/faq", label: dict.nav.faq },
    { href: "/tips", label: dict.nav.tips },
    { href: "/contact", label: dict.nav.contact },
  ];

  return (
    <footer className="bg-brand text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
        <div>
          <Image src="/logo-white.png" alt={site.name} width={468} height={194} className="h-20 w-auto" />
          <p className="mt-4 max-w-xs text-white/85">{t.tagline}</p>
          {(site.facebook || site.instagram) && (
            <div className="mt-5">
              <p className="text-sm font-semibold">{t.followUs}</p>
              <div className="mt-2 flex gap-3">
                {site.facebook && (
                  <a href={site.facebook} aria-label="Facebook" className="rounded-lg p-2 hover:bg-white/10" rel="noopener" target="_blank">
                    <FacebookIcon />
                  </a>
                )}
                {site.instagram && (
                  <a href={site.instagram} aria-label="Instagram" className="rounded-lg p-2 hover:bg-white/10" rel="noopener" target="_blank">
                    <InstagramIcon />
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        <nav aria-label={t.pages}>
          <p className="font-semibold">{t.pages}</p>
          <ul className="mt-3 space-y-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/85 hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-semibold">{t.visit}</p>
          <ul className="mt-3 space-y-3 text-white/85">
            <li className="flex gap-3">
              <PinIcon className="mt-0.5 h-5 w-5 shrink-0" />
              <a href={mapLinkUrl} target="_blank" rel="noopener" className="hover:text-white hover:underline">{fullAddress}</a>
            </li>
            <li className="flex gap-3">
              <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0" />
              <a href={site.phoneHref} className="hover:text-white hover:underline">{site.phoneDisplay}</a>
            </li>
            {site.email && (
              <li className="flex gap-3">
                <MailIcon className="mt-0.5 h-5 w-5 shrink-0" />
                <a href={`mailto:${site.email}`} className="hover:text-white hover:underline">{site.email}</a>
              </li>
            )}
            <li className="flex gap-3">
              <ClockIcon className="mt-0.5 h-5 w-5 shrink-0" />
              <span>{dict.common.hoursShort}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-6 text-sm text-white/80 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {year} {site.legalName}. {t.rights}</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-white hover:underline">{t.privacy}</Link>
            <Link href="/terms" className="hover:text-white hover:underline">{t.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
