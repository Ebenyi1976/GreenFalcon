"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CloseIcon, MenuIcon, PhoneIcon } from "@/components/Icons";
import type { Dictionary } from "@/lib/text";
import { site } from "@/lib/site";

type Props = {
  nav: Dictionary["nav"];
  common: Dictionary["common"];
};

export default function Header({ nav, common }: Props) {
  const pathname = usePathname() || "/";
  // The mobile menu remembers which page it was opened on, so it closes automatically on navigation.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  const links = [
    { href: "/employers", label: nav.employers },
    { href: "/jobs", label: nav.jobs },
    { href: "/industries", label: nav.industries },
    { href: "/about", label: nav.about },
    { href: "/faq", label: nav.faq },
    { href: "/tips", label: nav.tips },
    { href: "/contact", label: nav.contact },
  ];

  const isActive = (h: string) => pathname === h || pathname.startsWith(`${h}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-5 sm:h-20 sm:px-8">
        <Link href="/" className="shrink-0" aria-label={`${site.name} — ${nav.home}`}>
          <Image src="/logo.png" alt={site.name} width={468} height={194} priority className="h-12 w-auto sm:h-16" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-6 text-[15px] font-medium">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={`py-2 hover:text-brand ${isActive(l.href) ? "text-brand underline decoration-2 underline-offset-8" : "text-ink"}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* Phone button */}
          <a
            href={site.phoneHref}
            className="flex h-10 items-center gap-2 rounded-lg bg-brand px-3 text-sm font-semibold text-white hover:bg-brand-dark"
            aria-label={`${common.callUs}: ${site.phoneDisplay}`}
          >
            <PhoneIcon className="h-5 w-5" />
            <span className="hidden sm:inline">{site.phoneDisplay}</span>
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setOpenOn(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? common.closeMenu : common.menu}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line lg:hidden"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line bg-white lg:hidden">
          <ul className="mx-auto max-w-6xl px-5 py-3 sm:px-8">
            <li>
              <Link href="/" className="block rounded-lg px-3 py-3 text-lg font-medium hover:bg-tint">
                {nav.home}
              </Link>
            </li>
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={`block rounded-lg px-3 py-3 text-lg font-medium hover:bg-tint ${isActive(l.href) ? "text-brand" : ""}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
