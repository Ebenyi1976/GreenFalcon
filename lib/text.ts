import text from "@/content/text.json";

// All the words on the site live in content/text.json.
export type Dictionary = typeof text;
export const dict: Dictionary = text;
