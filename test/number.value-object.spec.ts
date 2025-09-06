import { NumberValueObject } from "../src/value-objects/number.value-object";
import { ValueObjectValidationError } from "../src/errors/value-object.error";

describe("NumberValueObject", () => {
  it("creates with a valid number and exposes value/toString/toJSON", () => {
    const vo = new NumberValueObject("age", 42);

    expect(vo.value).toBe(42);
    expect(vo.toString()).toBe("42");
    expect(vo.toJSON()).toEqual({ value: 42 });
  });

  it("handles negative, zero and large numbers", () => {
    const a = new NumberValueObject("n", -1);
    const b = new NumberValueObject("n", 0);
    const c = new NumberValueObject("n", 1e12);

    expect(a.value).toBe(-1);
    expect(b.value).toBe(0);
    expect(c.value).toBe(1e12);
  });

  it("equals compares two number value objects correctly", () => {
    const a = new NumberValueObject("n", 5);
    const b = new NumberValueObject("n", 5);
    const c = new NumberValueObject("n", 6);

    expect(a.equals(b)).toBe(true);
    expect(a.equals(c)).toBe(false);
    expect(a.equals(undefined)).toBe(false);
  });

  it("throws ValueObjectValidationError for NaN", () => {
    expect(() => new NumberValueObject("n", NaN)).toThrow(
      ValueObjectValidationError
    );

    try {
      new NumberValueObject("n", NaN);
    } catch (err: any) {
      expect(String(err)).toContain("valid number");
    }
  });

  it("throws ValueObjectValidationError when value is not a number", () => {
    expect(() => new NumberValueObject("n", "1" as any)).toThrow(
      ValueObjectValidationError
    );

    try {
      new NumberValueObject("n", "1" as any);
    } catch (err: any) {
      expect(String(err)).toContain("Value must be a valid number");
    }
  });

  it("throws ValueObjectValidationError when value is null or undefined", () => {
    expect(() => new NumberValueObject("n", null as any)).toThrow(
      ValueObjectValidationError
    );

    expect(() => new NumberValueObject("n", undefined as any)).toThrow(
      ValueObjectValidationError
    );
  });

  it("throws ValueObjectValidationError for Infinity and -Infinity", () => {
    expect(() => new NumberValueObject("n", Infinity)).toThrow(
      ValueObjectValidationError
    );

    expect(() => new NumberValueObject("n", -Infinity)).toThrow(
      ValueObjectValidationError
    );
  });
});
