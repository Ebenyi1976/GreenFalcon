import doc from "@/content/terms.json";
import LegalPage from "@/components/LegalPage";
import { dict } from "@/lib/text";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("terms", "/terms");

export default function TermsPage() {
  return <LegalPage title={dict.legal.termsTitle} doc={doc} dict={dict} />;
}
