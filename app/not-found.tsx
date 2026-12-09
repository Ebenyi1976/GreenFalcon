import { ButtonLink, Container } from "@/components/ui";
import { dict } from "@/lib/text";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="text-6xl font-bold text-brand">404</p>
      <h1 className="mt-4 text-2xl font-bold">{dict.notFound.title}</h1>
      <p className="mt-2 text-muted">{dict.notFound.text}</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <ButtonLink href="/">{dict.common.goHome}</ButtonLink>
        <ButtonLink href={site.phoneHref} variant="secondary">{site.phoneDisplay}</ButtonLink>
      </div>
    </Container>
  );
}
