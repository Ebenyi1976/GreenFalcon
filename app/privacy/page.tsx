import doc from "@/content/privacy.json";
import LegalPage from "@/components/LegalPage";
import { dict } from "@/lib/text";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("privacy", "/privacy");

export default function PrivacyPage() {
  return <LegalPage title={dict.legal.privacyTitle} doc={doc} dict={dict} />;
}
