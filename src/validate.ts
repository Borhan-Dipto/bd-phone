import { parseBdNumber } from "./parse.js";

/**
 * True if `input` is a Bangladeshi mobile number in any commonly written form (local,
 * international, with or without a leading "+", with spaces/dashes/dots mixed in).
 * Use `parseBdNumber()` directly if you need to know *why* an invalid input failed.
 */
export function isValidBdNumber(input: string): boolean {
  return parseBdNumber(input).ok;
}
