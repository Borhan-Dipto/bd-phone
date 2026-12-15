import { describe, expect, it } from "vitest";
import { formatBdNumber } from "./format.js";

describe("formatBdNumber", () => {
  it("defaults to local form", () => {
    expect(formatBdNumber("+8801712345678")).toBe("01712345678");
  });

  it("formats to local form explicitly", () => {
    expect(formatBdNumber("8801712345678", "local")).toBe("01712345678");
  });

  it("formats to international form", () => {
    expect(formatBdNumber("01712345678", "international")).toBe("+8801712345678");
  });

  it("normalises messy punctuation to a clean canonical form", () => {
    expect(formatBdNumber("01712-345.678", "international")).toBe("+8801712345678");
  });

  it("returns null, not a throw, for an unparseable input", () => {
    expect(formatBdNumber("not a number")).toBeNull();
    expect(formatBdNumber("12345", "international")).toBeNull();
  });
});
