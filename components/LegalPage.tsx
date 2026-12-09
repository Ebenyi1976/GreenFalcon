import { Container } from "@/components/ui";
import type { Dictionary } from "@/lib/text";

type Doc = {
  lastUpdated: string;
  sections: { h: string; p: string[] }[];
};

export default function LegalPage({ title, doc, dict }: { title: string; doc: Doc; dict: Dictionary }) {
  return (
    <Container className="max-w-3xl py-12 sm:py-16">
      {/* TODO: confirm — remove this draft banner once reviewed. */}
      <p className="rounded-lg border-l-4 border-amber-600 bg-amber-50 p-4 text-sm font-semibold text-amber-900">{dict.legal.draftNotice}</p>
      <h1 className="mt-8 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
      <p className="mt-2 text-muted">
        {dict.legal.lastUpdated}: {doc.lastUpdated}
      </p>
      <div className="mt-8 space-y-8">
        {doc.sections.map((s) => (
          <section key={s.h}>
            <h2 className="text-xl font-bold text-ink">{s.h}</h2>
            {s.p.map((p) => (
              <p key={p} className="mt-3 text-ink/90">{p}</p>
            ))}
          </section>
        ))}
      </div>
    </Container>
  );
}
