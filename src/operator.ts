import { parseBdNumber } from "./parse.js";

export type BdOperator = "grameenphone" | "banglalink" | "robi" | "teletalk";

export interface OperatorGuess {
  /** `null` when `input` isn't a parseable BD mobile number at all. */
  operator: BdOperator | null;
  /**
   * Always `true`. This prefix-to-operator table has NOT been checked against
   * real-world numbers or an official source from any operator — it's a guess built
   * from commonly cited prefix ranges, not a confirmed fact. Do not surface it to a
   * user as a definite answer; always show this flag alongside it.
   */
  unverified: true;
}

/**
 * UNVERIFIED — commonly cited Bangladeshi mobile operator prefix ranges, keyed by the
 * single digit that follows the "01" trunk prefix (e.g. "7" for a 017 number). Not
 * checked against an official source or real-world numbers. 016 is included under Robi
 * reflecting its well-known 2016 merger with Airtel, not a confirmed current mapping.
 * See ROADMAP.md — this must stay flagged unverified until the owner checks it against
 * real data, per the project's hard rule against marking unverified things as fact.
 */
const OPERATOR_BY_DIGIT: Record<string, BdOperator> = {
  "3": "grameenphone", // 013
  "4": "banglalink", // 014
  "5": "teletalk", // 015
  "6": "robi", // 016 — historically Airtel, merged into Robi in 2016
  "7": "grameenphone", // 017
  "8": "robi", // 018
  "9": "banglalink", // 019
};

/**
 * Guesses which mobile operator a BD number belongs to from its prefix. UNVERIFIED —
 * see `OPERATOR_BY_DIGIT` above and ROADMAP.md. Never throws; returns
 * `{ operator: null, unverified: true }` for an input that isn't a valid BD mobile
 * number at all.
 */
export function detectOperator(input: string): OperatorGuess {
  const result = parseBdNumber(input);
  if (!result.ok) {
    return { operator: null, unverified: true };
  }
  return { operator: OPERATOR_BY_DIGIT[result.value.operatorDigit] ?? null, unverified: true };
}
