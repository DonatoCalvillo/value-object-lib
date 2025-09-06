import { BooleanValueObject } from "../src/value-objects/boolean.value-object";
import { ValueObjectValidationError } from "../src/errors/value-object.error";

describe("BooleanValueObject", () => {
  it("creates with boolean true and exposes value/toString/toJSON", () => {
    const vo = new BooleanValueObject("flag", true);

    expect(vo.value).toBe(true);
    expect(vo.toString()).toBe("true");
    expect(vo.toJSON()).toEqual({ value: true });
  });

  it("creates with boolean false and exposes value/toString/toJSON", () => {
    const vo = new BooleanValueObject("flag", false);

    expect(vo.value).toBe(false);
    expect(vo.toString()).toBe("false");
    expect(vo.toJSON()).toEqual({ value: false });
  });

  it("equals compares two boolean value objects correctly", () => {
    const a = new BooleanValueObject("flag", true);
    const b = new BooleanValueObject("flag", true);
    const c = new BooleanValueObject("flag", false);

    expect(a.equals(b)).toBe(true);
    expect(a.equals(c)).toBe(false);
  });

  it("throws ValueObjectValidationError when value is not a boolean", () => {
    expect(() => new BooleanValueObject("flag", 1 as any)).toThrow(
      ValueObjectValidationError
    );

    try {
      // trigger to inspect the message
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      new BooleanValueObject("flag", "true" as any);
    } catch (err: any) {
      expect(String(err)).toContain("Value must be a boolean");
    }
  });
});
