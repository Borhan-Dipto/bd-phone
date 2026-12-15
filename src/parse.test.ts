import { describe, expect, it } from "vitest";
import { parseBdNumber } from "./parse.js";

const EXPECTED = {
  local: "01712345678",
  international: "+8801712345678",
  operatorDigit: "7",
};

describe("parseBdNumber", () => {
  it("parses the local form with the leading trunk zero", () => {
    const result = parseBdNumber("01712345678");
    expect(result).toEqual({ ok: true, value: EXPECTED });
  });

  it("parses the bare national number with no leading zero (e.g. a spreadsheet that dropped it)", () => {
    const result = parseBdNumber("1712345678");
    expect(result).toEqual({ ok: true, value: EXPECTED });
  });

  it("parses the international form with a leading +", () => {
    const result = parseBdNumber("+8801712345678");
    expect(result).toEqual({ ok: true, value: EXPECTED });
  });

  it("parses the international form without a leading + (common once a + is stripped by a spreadsheet)", () => {
    const result = parseBdNumber("8801712345678");
    expect(result).toEqual({ ok: true, value: EXPECTED });
  });

  it("parses the 00-exit-code form", () => {
    const result = parseBdNumber("008801712345678");
    expect(result).toEqual({ ok: true, value: EXPECTED });
  });

  it("parses +880 pasted in front of an already-local-formatted number", () => {
    const result = parseBdNumber("+880 01712345678");
    expect(result).toEqual({ ok: true, value: EXPECTED });
  });

  it("ignores spaces, dashes, dots and parentheses", () => {
    expect(parseBdNumber("01712-345678")).toEqual({ ok: true, value: EXPECTED });
    expect(parseBdNumber("01712 345 678")).toEqual({ ok: true, value: EXPECTED });
    expect(parseBdNumber("(01712) 345.678")).toEqual({ ok: true, value: EXPECTED });
    expect(parseBdNumber("+880 1712-345678")).toEqual({ ok: true, value: EXPECTED });
  });

  it("reports the right operator digit for each BD mobile prefix", () => {
    for (const digit of ["3", "4", "5", "6", "7", "8", "9"]) {
      const result = parseBdNumber(`01${digit}12345678`);
      expect(result.ok).toBe(true);
      if (result.ok) expect(result.value.operatorDigit).toBe(digit);
    }
  });

  it("rejects an empty string", () => {
    expect(parseBdNumber("")).toEqual({ ok: false, error: "empty" });
    expect(parseBdNumber("   ")).toEqual({ ok: false, error: "empty" });
  });

  it("rejects text with no digits at all", () => {
    expect(parseBdNumber("not a number")).toEqual({ ok: false, error: "empty" });
  });

  it("rejects too few digits", () => {
    expect(parseBdNumber("12345")).toEqual({ ok: false, error: "not-enough-digits" });
  });

  it("rejects way too many digits", () => {
    expect(parseBdNumber("123456789012345678")).toEqual({ ok: false, error: "too-many-digits" });
  });

  it("rejects a foreign number that happens to be a plausible length", () => {
    // A 10-digit Indian mobile number with its own country code (+91), not reducible
    // to a 10-digit BD national number by stripping BD-specific prefixes.
    expect(parseBdNumber("+919812345678")).toEqual({ ok: false, error: "wrong-country-code" });
  });

  it("rejects a BD landline-shaped number (second digit outside the 3-9 mobile range)", () => {
    expect(parseBdNumber("01212345678")).toEqual({ ok: false, error: "not-mobile-prefix" });
  });

  it("rejects a number starting with something other than 01/1 after reduction", () => {
    expect(parseBdNumber("0212345678")).toEqual({ ok: false, error: "not-mobile-prefix" });
  });
});
