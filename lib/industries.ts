import { WarehouseIcon, CleaningIcon, KeyIcon, EventIcon, GearIcon, ShieldIcon } from "@/components/Icons";

// Order in which the six industries appear everywhere on the site.
// The text for each one lives in content/text.json under "industries.items".
export const industryList = [
  { key: "warehouse", Icon: WarehouseIcon },
  { key: "janitorial", Icon: CleaningIcon },
  { key: "turnover", Icon: KeyIcon },
  { key: "events", Icon: EventIcon },
  { key: "general", Icon: GearIcon },
  // TODO: confirm — In California, providing licensed security guards requires a BSIS
  // Private Patrol Operator (PPO) license. Copy for this card only describes non-guard
  // support roles. Confirm the roles you offer before launch.
  { key: "security", Icon: ShieldIcon },
] as const;

export type IndustryKey = (typeof industryList)[number]["key"];
