import { WarehouseIcon, CleaningIcon, KeyIcon, EventIcon, GearIcon, ShieldIcon } from "@/components/Icons";

// Order in which the six industries appear everywhere on the site.
// The text for each one lives in content/text.json under "industries.items".
export const industryList = [
  { key: "warehouse", Icon: WarehouseIcon },
  { key: "janitorial", Icon: CleaningIcon },
  { key: "turnover", Icon: KeyIcon },
  { key: "events", Icon: EventIcon },
  { key: "general", Icon: GearIcon },
  // Confirmed Dec 2026: non-guard support roles only (front desk, check-in, parking, access).
  // Providing licensed security guards in California requires a BSIS PPO license.
  { key: "security", Icon: ShieldIcon },
] as const;

export type IndustryKey = (typeof industryList)[number]["key"];
