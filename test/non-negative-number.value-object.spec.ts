import { NonNegativeNumberValueObject } from "../src/value-objects/non-negative-number.value-object";
import { ValueObjectValidationError } from "../src/errors/value-object.error";

describe("NonNegativeNumberValueObject", () => {
  it("creates with zero and positive numbers and exposes value/toString/toJSON", () => {
    const zero = new NonNegativeNumberValueObject("n", 0);
    const positive = new NonNegativeNumberValueObject("n", 123.45);

    expect(zero.value).toBe(0);
    expect(zero.toString()).toBe("0");
    expect(zero.toJSON()).toEqual({ value: 0 });

    expect(positive.value).toBe(123.45);
    expect(positive.toString()).toBe("123.45");
    expect(positive.toJSON()).toEqual({ value: 123.45 });
  });

  it("equals compares two non-negative number value objects correctly", () => {
    const a = new NonNegativeNumberValueObject("n", 5);
    const b = new NonNegativeNumberValueObject("n", 5);
    const c = new NonNegativeNumberValueObject("n", 6);

    expect(a.equals(b)).toBe(true);
    expect(a.equals(c)).toBe(false);
    expect(a.equals(undefined)).toBe(false);
  });

  it("throws ValueObjectValidationError for negative numbers", () => {
    expect(() => new NonNegativeNumberValueObject("n", -1)).toThrow(
      ValueObjectValidationError
    );

    try {
      new NonNegativeNumberValueObject("n", -0.0001);
    } catch (err: any) {
      expect(String(err)).toContain("non-negative");
    }
  });

  it("inherits number validation: throws for NaN and Infinity", () => {
    expect(() => new NonNegativeNumberValueObject("n", NaN)).toThrow(
      ValueObjectValidationError
    );

    expect(() => new NonNegativeNumberValueObject("n", Infinity)).toThrow(
      ValueObjectValidationError
    );
  });

  it("throws ValueObjectValidationError for non-number types and null/undefined", () => {
    expect(() => new NonNegativeNumberValueObject("n", "1" as any)).toThrow(
      ValueObjectValidationError
    );

    expect(() => new NonNegativeNumberValueObject("n", null as any)).toThrow(
      ValueObjectValidationError
    );

    expect(() => new NonNegativeNumberValueObject("n", undefined as any)).toThrow(
      ValueObjectValidationError
    );
  });
});
