import { EnumValueObject } from "../src/value-objects/enum.value-object";
import { ValueObjectValidationError } from "../src/errors/value-object.error";

describe("EnumValueObject", () => {
  it("creates with a valid string enum value and exposes value/toString/toJSON", () => {
    const Colors = { RED: "red", BLUE: "blue" } as const;
    const vo = new EnumValueObject("color", "red", Colors);

    expect(vo.value).toBe("red");
    expect(vo.toString()).toBe("red");
    expect(vo.toJSON()).toEqual({ value: "red" });
  });

  it("equals compares two enum value objects correctly", () => {
    const Colors = { RED: "red", BLUE: "blue" } as const;
    const a = new EnumValueObject("color", "red", Colors);
    const b = new EnumValueObject("color", "red", Colors);
    const c = new EnumValueObject("color", "blue", Colors);

    expect(a.equals(b)).toBe(true);
    expect(a.equals(c)).toBe(false);
    expect(a.equals(undefined)).toBe(false);
  });

  it("throws ValueObjectValidationError for a value not present in string enum and includes allowed values in message", () => {
    const Colors = { RED: "red", BLUE: "blue" } as const;

    expect(() => new EnumValueObject("color", "green", Colors)).toThrow(
      ValueObjectValidationError
    );

    try {
      new EnumValueObject("color", "green", Colors);
    } catch (err: any) {
      expect(String(err)).toContain("allowed enum values");
      expect(String(err)).toContain("red, blue");
    }
  });

  it("supports numeric enum values and validates correctly", () => {
    const Numbers = { ONE: 1, TWO: 2 } as const;
    const vo = new EnumValueObject("num", 1, Numbers);

    expect(vo.value).toBe(1);
    expect(vo.toString()).toBe("1");
    expect(vo.toJSON()).toEqual({ value: 1 });

    expect(() => new EnumValueObject("num", 3, Numbers)).toThrow(
      ValueObjectValidationError
    );
  });

  it("throws ValueObjectValidationError when value is null or undefined", () => {
    const Colors = { RED: "red", BLUE: "blue" } as const;

    expect(() => new EnumValueObject("color", null as any, Colors)).toThrow(
      ValueObjectValidationError
    );

    expect(
      () => new EnumValueObject("color", undefined as any, Colors)
    ).toThrow(ValueObjectValidationError);
  });
});
