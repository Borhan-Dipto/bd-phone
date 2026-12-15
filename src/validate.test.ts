import { describe, expect, it } from "vitest";
import { isValidBdNumber } from "./validate.js";

describe("isValidBdNumber", () => {
  it("accepts a valid BD mobile number in any recognised form", () => {
    expect(isValidBdNumber("01712345678")).toBe(true);
    expect(isValidBdNumber("+8801812345678")).toBe(true);
    expect(isValidBdNumber("1912345678")).toBe(true);
  });

  it("rejects anything parseBdNumber would reject", () => {
    expect(isValidBdNumber("")).toBe(false);
    expect(isValidBdNumber("12345")).toBe(false);
    expect(isValidBdNumber("01212345678")).toBe(false);
    expect(isValidBdNumber("+919812345678")).toBe(false);
  });
});
