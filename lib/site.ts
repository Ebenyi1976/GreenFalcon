// ─────────────────────────────────────────────────────────────
// Business facts used across the whole site.
// Edit these values here; every page picks them up automatically.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Green Falcon Staffing",
  legalName: "Green Falcon Staffing LLC",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.greenfalconstaffing.com",
  foundingYear: 2023,
  phoneDisplay: "(424) 271-0040",
  phoneHref: "tel:+14242710040",
  phoneE164: "+14242710040",

  // [PLACEHOLDER] Add your public email address. Leave "" to hide it on the site.
  email: "info@greenfalconstaffing.com",

  // [PLACEHOLDER] Paste full links, e.g. "https://www.facebook.com/yourpage". Leave "" to hide.
  facebook: "",
  instagram: "",

  // TODO: add number. WhatsApp number in international format, digits only, e.g. "14242710040".
  // Leave "" to hide the WhatsApp button.
  whatsapp: "",

  address: {
    street: "6816 Pacific Blvd #204",
    city: "Huntington Park",
    region: "CA",
    postalCode: "90255",
    country: "US",
  },
  // Approximate coordinates of the office (used for Google search data only).
  geo: { lat: 33.9761, lng: -118.2251 },

  hours: { days: "Mo-Fr", opens: "09:00", closes: "17:00" },

  serviceArea: [
    "Huntington Park",
    "Vernon",
    "Commerce",
    "South Gate",
    "Bell",
    "Maywood",
    "Cudahy",
    "Downey",
    "Lynwood",
    "East LA",
  ],
} as const;

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  fullAddress,
)}&output=embed`;

export const mapLinkUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `Green Falcon Staffing, ${fullAddress}`,
)}`;
