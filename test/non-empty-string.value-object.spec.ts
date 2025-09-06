import { NonEmptyStringValueObject } from "../src/value-objects/non-empty-string.value-object";
import { ValueObjectValidationError } from "../src/errors/value-object.error";

describe("NonEmptyStringValueObject", () => {
  it("creates with a non-empty string and exposes value/toString/toJSON", () => {
    const vo = new NonEmptyStringValueObject("name", "hello");

    expect(vo.value).toBe("hello");
    expect(vo.toString()).toBe("hello");
    expect(vo.toJSON()).toEqual({ value: "hello" });
  });

  it("equals compares two non-empty string value objects correctly", () => {
    const a = new NonEmptyStringValueObject("name", "x");
    const b = new NonEmptyStringValueObject("name", "x");
    const c = new NonEmptyStringValueObject("name", "y");

    expect(a.equals(b)).toBe(true);
    expect(a.equals(c)).toBe(false);
    expect(a.equals(undefined)).toBe(false);
  });

  it("throws ValueObjectValidationError for empty or whitespace-only strings", () => {
    expect(() => new NonEmptyStringValueObject("name", "")).toThrow(
      ValueObjectValidationError
    );

    try {
      new NonEmptyStringValueObject("name", "");
    } catch (err: any) {
      expect(String(err)).toContain("String cannot be empty");
    }

    expect(() => new NonEmptyStringValueObject("name", "   ")).toThrow(
      ValueObjectValidationError
    );
  });

  it("throws ValueObjectValidationError when value is not a string (inherited StringValueObject validation)", () => {
    expect(() => new NonEmptyStringValueObject("name", 123 as any)).toThrow(
      ValueObjectValidationError
    );

    try {
      new NonEmptyStringValueObject("name", 123 as any);
    } catch (err: any) {
      expect(String(err)).toContain("Value must be a string");
    }
  });

  it("throws ValueObjectValidationError when value is null or undefined", () => {
    expect(() => new NonEmptyStringValueObject("name", null as any)).toThrow(
      ValueObjectValidationError
    );

    expect(() => new NonEmptyStringValueObject("name", undefined as any)).toThrow(
      ValueObjectValidationError
    );
  });
});
