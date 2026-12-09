import { dict } from "@/lib/text";
import { site } from "@/lib/site";

/** schema.org EmploymentAgency data so Google understands the business (address, phone, hours). */
export default function JsonLd() {
  const sameAs = [site.facebook, site.instagram].filter(Boolean);
  const data = {
    "@context": "https://schema.org",
    "@type": "EmploymentAgency",
    "@id": `${site.url}/#business`,
    name: site.legalName,
    alternateName: site.name,
    url: site.url,
    logo: `${site.url}/logo.png`,
    image: `${site.url}/logo.png`,
    description: dict.meta.home.description,
    telephone: site.phoneE164,
    ...(site.email ? { email: site.email } : {}),
    foundingDate: String(site.foundingYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: site.hours.opens,
        closes: site.hours.closes,
      },
    ],
    areaServed: [...site.serviceArea.map((c) => ({ "@type": "City", name: `${c}, CA` })), { "@type": "AdministrativeArea", name: "Los Angeles County, CA" }],
    ...(sameAs.length ? { sameAs } : {}),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
