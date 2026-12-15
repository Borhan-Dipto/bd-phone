import { describe, expect, it } from "vitest";
import { detectOperator } from "./operator.js";

describe("detectOperator (unverified)", () => {
  it("always flags the guess as unverified", () => {
    expect(detectOperator("01712345678").unverified).toBe(true);
    expect(detectOperator("not a number").unverified).toBe(true);
  });

  it("returns null operator for an unparseable input", () => {
    expect(detectOperator("not a number")).toEqual({ operator: null, unverified: true });
    expect(detectOperator("")).toEqual({ operator: null, unverified: true });
  });

  it("guesses the expected operator for each documented prefix digit", () => {
    expect(detectOperator("01312345678").operator).toBe("grameenphone");
    expect(detectOperator("01412345678").operator).toBe("banglalink");
    expect(detectOperator("01512345678").operator).toBe("teletalk");
    expect(detectOperator("01612345678").operator).toBe("robi");
    expect(detectOperator("01712345678").operator).toBe("grameenphone");
    expect(detectOperator("01812345678").operator).toBe("robi");
    expect(detectOperator("01912345678").operator).toBe("banglalink");
  });

  it("works from any recognised input form, not just local", () => {
    expect(detectOperator("+8801712345678").operator).toBe("grameenphone");
    expect(detectOperator("1912345678").operator).toBe("banglalink");
  });
});
