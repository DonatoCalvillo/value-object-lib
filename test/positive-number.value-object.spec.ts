import { PositiveNumberValueObject } from "../src/value-objects/positive-number.value-object";
import { ValueObjectValidationError } from "../src/errors/value-object.error";

describe("PositiveNumberValueObject", () => {
  it("creates with positive numbers and exposes value/toString/toJSON", () => {
    const a = new PositiveNumberValueObject("n", 1);
    const b = new PositiveNumberValueObject("n", 123.456);

    expect(a.value).toBe(1);
    expect(a.toString()).toBe("1");
    expect(a.toJSON()).toEqual({ value: 1 });

    expect(b.value).toBe(123.456);
    expect(b.toString()).toBe("123.456");
  });

  it("equals compares two positive number value objects correctly", () => {
    const a = new PositiveNumberValueObject("n", 5);
    const b = new PositiveNumberValueObject("n", 5);
    const c = new PositiveNumberValueObject("n", 6);

    expect(a.equals(b)).toBe(true);
    expect(a.equals(c)).toBe(false);
    expect(a.equals(undefined)).toBe(false);
  });

  it("throws ValueObjectValidationError for zero and negative numbers", () => {
    expect(() => new PositiveNumberValueObject("n", 0)).toThrow(
      ValueObjectValidationError
    );

    expect(() => new PositiveNumberValueObject("n", -1)).toThrow(
      ValueObjectValidationError
    );

    try {
      new PositiveNumberValueObject("n", 0);
    } catch (err: any) {
      expect(String(err)).toContain("positive");
    }
  });

  it("inherits number validation: throws for NaN and Infinity", () => {
    expect(() => new PositiveNumberValueObject("n", NaN)).toThrow(
      ValueObjectValidationError
    );

    expect(() => new PositiveNumberValueObject("n", Infinity)).toThrow(
      ValueObjectValidationError
    );
  });

  it("throws ValueObjectValidationError for non-number types and null/undefined", () => {
    expect(() => new PositiveNumberValueObject("n", "1" as any)).toThrow(
      ValueObjectValidationError
    );

    expect(() => new PositiveNumberValueObject("n", null as any)).toThrow(
      ValueObjectValidationError
    );

    expect(() => new PositiveNumberValueObject("n", undefined as any)).toThrow(
      ValueObjectValidationError
    );
  });
});
