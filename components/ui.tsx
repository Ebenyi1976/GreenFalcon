import Link from "next/link";
import type { ReactNode } from "react";
import { ImageIcon } from "@/components/Icons";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({
  children,
  tint = false,
  className = "",
  id,
  labelledBy,
}: {
  children: ReactNode;
  tint?: boolean;
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`py-16 sm:py-20 ${tint ? "bg-tint" : ""} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

const btnBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-6 py-3 text-base font-semibold transition-colors text-center";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
  className?: string;
}) {
  const styles = {
    primary: "bg-brand text-white hover:bg-brand-dark",
    secondary: "border-2 border-brand text-brand hover:bg-tint",
    light: "bg-white text-brand hover:bg-tint",
  }[variant];
  const isExternal = href.startsWith("tel:") || href.startsWith("http") || href.startsWith("mailto:");
  if (isExternal) {
    return (
      <a href={href} className={`${btnBase} ${styles} ${className}`}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={`${btnBase} ${styles} ${className}`}>
      {children}
    </Link>
  );
}

export function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="border-b border-line bg-tint">
      <Container className="py-12 sm:py-16">
        <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-ink sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-muted">{intro}</p>}
      </Container>
    </div>
  );
}

/**
 * Placeholder box for a photo. Replace with:
 *   <Image src="/images/your-photo.jpg" alt="..." fill className="object-cover" />
 * See README → "Swap photos".
 */
export function PhotoPlaceholder({
  label,
  placeholderText,
  className = "",
}: {
  label: string;
  placeholderText: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${placeholderText}: ${label}`}
      className={`flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-brand/30 bg-tint p-6 text-center text-sm text-muted ${className}`}
    >
      <ImageIcon className="h-8 w-8 text-brand/60" />
      <span className="font-semibold uppercase tracking-wide text-brand/70">{placeholderText}</span>
      <span className="max-w-xs">{label}</span>
    </div>
  );
}

export function H2({ children, id, className = "" }: { children: ReactNode; id?: string; className?: string }) {
  return (
    <h2 id={id} className={`text-2xl font-bold tracking-tight text-ink sm:text-4xl ${className}`}>
      {children}
    </h2>
  );
}
