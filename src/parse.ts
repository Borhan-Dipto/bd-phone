import type { BdNumberParseResult } from "./types.js";

/**
 * Matches a Bangladeshi mobile national significant number once every country-code,
 * exit-code and trunk-zero prefix has been stripped off: a leading "1", an
 * operator-identifying digit from 3-9, then 8 more digits (10 digits total).
 */
const NSN_PATTERN = /^1[3-9]\d{8}$/;

/** Strips `prefix` off the front of `s`, or returns `null` if `s` doesn't start with it. */
function stripPrefix(s: string, prefix: string): string | null {
  return s.startsWith(prefix) ? s.slice(prefix.length) : null;
}

/**
 * Repeatedly strips exit-code ("0088"), country-code ("880") and trunk-zero ("0",
 * only once the string is down to 11 digits) prefixes from a digit-only string until
 * exactly 10 digits remain (the national significant number) or no more recognised
 * prefix applies.
 *
 * Written as a loop rather than one fixed-length branch per input shape so combined
 * mistakes — like someone pasting the country code in front of an already
 * locally-formatted number ("+880" followed by "01712345678") — reduce correctly too,
 * without hand-listing every combination of prefixes a person might paste together.
 */
function reduceToNationalNumber(digitsOnly: string): string {
  let s = digitsOnly;
  const MAX_STRIPS = 4;
  for (let i = 0; i < MAX_STRIPS && s.length > 10; i++) {
    const afterExitCode = stripPrefix(s, "0088");
    const afterCountryCode = stripPrefix(s, "880");
    const afterTrunkZero = s.length === 11 ? stripPrefix(s, "0") : null;
    const next = afterExitCode ?? afterCountryCode ?? afterTrunkZero;
    if (next === null) break;
    s = next;
  }
  return s;
}

/**
 * Parses arbitrary user- or export-provided text as a Bangladeshi mobile number.
 * Recognises the local form ("01712345678"), the international form with or without a
 * leading "+" ("+8801712345678" / "8801712345678"), the "00" exit-code form someone
 * might type instead of "+" ("008801712345678"), common combined mistakes (the country
 * code pasted in front of an already-local-formatted number), and all of the above with
 * spaces, dashes, dots or parentheses mixed in. Never throws — every outcome, valid or
 * not, comes back as a `BdNumberParseResult`.
 */
export function parseBdNumber(input: string): BdNumberParseResult {
  if (typeof input !== "string" || input.trim().length === 0) {
    return { ok: false, error: "empty" };
  }

  const digitsOnly = input.replace(/\D/g, "");
  if (digitsOnly.length === 0) {
    return { ok: false, error: "empty" };
  }

  const nsn = reduceToNationalNumber(digitsOnly);

  if (nsn.length < 10) {
    return { ok: false, error: "not-enough-digits" };
  }
  if (nsn.length > 14) {
    return { ok: false, error: "too-many-digits" };
  }
  if (nsn.length !== 10) {
    // Stuck between 11 and 14 digits with no more BD prefix left to strip — most
    // likely a non-Bangladeshi number (a different country code) rather than a
    // mistyped BD one.
    return { ok: false, error: "wrong-country-code" };
  }
  if (!NSN_PATTERN.test(nsn)) {
    return { ok: false, error: "not-mobile-prefix" };
  }

  return {
    ok: true,
    value: {
      local: `0${nsn}`,
      international: `+880${nsn}`,
      operatorDigit: nsn[1] ?? "",
    },
  };
}
