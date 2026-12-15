import { parseBdNumber } from "./parse.js";

export type BdNumberFormat = "local" | "international";

/**
 * Formats a Bangladeshi mobile number given in any recognised form into a single
 * canonical shape: `"local"` (the default, "01712345678") or `"international"`
 * ("+8801712345678"). Returns `null` — rather than throwing — when `input` isn't a
 * parseable BD mobile number; call `parseBdNumber()` directly if you need to know why.
 */
export function formatBdNumber(input: string, format: BdNumberFormat = "local"): string | null {
  const result = parseBdNumber(input);
  if (!result.ok) return null;
  return format === "international" ? result.value.international : result.value.local;
}
