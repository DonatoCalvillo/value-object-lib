import { DateValueObject } from "../src/value-objects/date.value-object";
import { ValueObjectValidationError } from "../src/errors/value-object.error";

describe("DateValueObject", () => {
  it("creates with a valid Date and exposes value/toString/toJSON", () => {
    const d = new Date("2020-01-01T00:00:00.000Z");
    const vo = new DateValueObject("date", d);

    expect(vo.value).toBe(d);
    expect(vo.toString()).toBe(String(d));
    expect(vo.toJSON()).toEqual({ value: d });
  });

  it("equals compares two date value objects correctly", () => {
    const a = new DateValueObject("date", new Date("2020-01-01T00:00:00.000Z"));
    const b = new DateValueObject("date", new Date("2020-01-01T00:00:00.000Z"));
    const c = new DateValueObject("date", new Date("2021-01-01T00:00:00.000Z"));

    expect(a.equals(b)).toBe(true);
    expect(a.equals(c)).toBe(false);
    expect(a.equals(undefined)).toBe(false);
  });

  it("throws ValueObjectValidationError when value is not a Date or is invalid", () => {
    expect(() => new DateValueObject("date", "not-a-date" as any)).toThrow(
      ValueObjectValidationError
    );

    try {
      // invalid date instance
      new DateValueObject("date", new Date("invalid date") as any);
    } catch (err: any) {
      expect(String(err)).toContain("Invalid date");
    }
  });
});
