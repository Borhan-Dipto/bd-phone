/** A Bangladeshi mobile number successfully parsed from arbitrary input. */
export interface ParsedBdNumber {
  /** Local form with the leading trunk zero, e.g. "01712345678" (11 digits). */
  local: string;
  /** International form with the country code, e.g. "+8801712345678". */
  international: string;
  /**
   * The digit right after "01" that identifies which operator range the number falls
   * in (e.g. "7" for a 017 number). This raw digit is read directly off the number, so
   * it's always correct; turning it into an operator *name* is a separate, unverified
   * step — see `detectOperator()`.
   */
  operatorDigit: string;
}

/** Why a given input could not be parsed as a Bangladeshi mobile number. */
export type BdNumberParseError =
  | "empty"
  | "not-enough-digits"
  | "too-many-digits"
  | "wrong-country-code"
  | "not-mobile-prefix";

export type BdNumberParseResult =
  | { ok: true; value: ParsedBdNumber }
  | { ok: false; error: BdNumberParseError };
