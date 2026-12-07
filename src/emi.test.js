import { describe, it, expect } from "vitest";
import { calculateEmi, validate } from "./emi";

describe("calculateEmi", () => {
  it("10 lakh at 10% for 120 months", () => {
    const result = calculateEmi(1000000, 10, 120);
    expect(result.emi).toBeCloseTo(13215.07, 1);
    expect(result.totalInterest).toBeCloseTo(585808.84, 0);
  });

  it("works with 0% interest", () => {
    const result = calculateEmi(120000, 0, 12);
    expect(result.emi).toBe(10000);
    expect(result.totalInterest).toBe(0);
  });
});

describe("validate", () => {
  it("passes for good input", () => {
    expect(validate("500000", "8.5", "60")).toEqual({});
  });

  it("fails for empty fields", () => {
    const errors = validate("", "", "");
    expect(errors.amount).toBeDefined();
    expect(errors.rate).toBeDefined();
    expect(errors.tenure).toBeDefined();
  });

  it("rejects a negative rate", () => {
    expect(validate("500000", "-1", "60").rate).toBeDefined();
  });

  it("rejects decimal months", () => {
    expect(validate("500000", "8", "12.5").tenure).toBeDefined();
  });

  it("rejects tenure above 360 months", () => {
    expect(validate("500000", "8", "361").tenure).toBeDefined();
  });
});
