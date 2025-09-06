import { StringValueObject } from "../src/value-objects/string.value-object";
import { ValueObjectValidationError } from "../src/errors/value-object.error";

describe("StringValueObject", () => {
  it("creates with string value and returns correct props", () => {
    const vo = new StringValueObject("name", "hello");

    expect(vo.value).toBe("hello");
    expect(vo.toString()).toBe("hello");
    expect(vo.toJSON()).toEqual({ value: "hello" });
  });

  it("equals compares value objects", () => {
    const a = new StringValueObject("name", "x");
    const b = new StringValueObject("name", "x");
    const c = new StringValueObject("name", "y");

    expect(a.equals(b)).toBe(true);
    expect(a.equals(c)).toBe(false);
    expect(a.equals(undefined)).toBe(false);
  });

  it("throws ValueObjectValidationError when value is not a string", () => {
    expect(() => new StringValueObject("name", 123 as any)).toThrow(
      ValueObjectValidationError
    );
  });
});
