import { PhoneNumberValueObject } from "../src/value-objects/phone-number.value-object";
import { ValueObjectValidationError } from "../src/errors/value-object.error";

describe("PhoneNumberValueObject", () => {
  it("creates with valid phone numbers (boundary and examples) and exposes value/toString/toJSON", () => {
    // minimum: country code 1 digit + subscriber 9 digits => total digits 10
    const min = "+1" + "123456789"; // +1123456789
    // example from file
    const example = "+511234567890";
    // maximum: country code 3 digits + subscriber 12 digits => total digits 15
    const max = "+123" + "123456789012"; // +123123456789012

    const vMin = new PhoneNumberValueObject("phone", min);
    const vEx = new PhoneNumberValueObject("phone", example);
    const vMax = new PhoneNumberValueObject("phone", max);

    expect(vMin.value).toBe(min);
    expect(vMin.toString()).toBe(min);
    expect(vMin.toJSON()).toEqual({ value: min });

    expect(vEx.value).toBe(example);
    expect(vMax.value).toBe(max);
  });

  it("equals compares two phone number value objects correctly", () => {
    const a = new PhoneNumberValueObject("phone", "+511234567890");
    const b = new PhoneNumberValueObject("phone", "+511234567890");
    const c = new PhoneNumberValueObject("phone", "+519876543210");

    expect(a.equals(b)).toBe(true);
    expect(a.equals(c)).toBe(false);
    expect(a.equals(undefined)).toBe(false);
  });

  describe("invalid formats", () => {
    it("rejects missing plus sign", () => {
      expect(() => new PhoneNumberValueObject("phone", "511234567890" as any)).toThrow(
        ValueObjectValidationError
      );
    });

    it("rejects spaces, dashes and parentheses", () => {
      expect(() => new PhoneNumberValueObject("phone", "+51 1234567890" as any)).toThrow(
        ValueObjectValidationError
      );
      expect(() => new PhoneNumberValueObject("phone", "+51-1234567890" as any)).toThrow(
        ValueObjectValidationError
      );
      expect(() => new PhoneNumberValueObject("phone", "+51(123)4567890" as any)).toThrow(
        ValueObjectValidationError
      );
    });

    it("rejects letters and other non-digit characters", () => {
      expect(() => new PhoneNumberValueObject("phone", "+51ABCDEF123" as any)).toThrow(
        ValueObjectValidationError
      );
    });

    it("rejects too short and too long subscriber numbers or country codes", () => {
      // subscriber too short (8 instead of minimum 9)
      expect(() => new PhoneNumberValueObject("phone", "+112345678" as any)).toThrow(
        ValueObjectValidationError
      );

      // subscriber too long (13 instead of max 12)
      expect(() => new PhoneNumberValueObject("phone", "+1111234567890123" as any)).toThrow(
        ValueObjectValidationError
      );

  // country code too long (4 digits) with total digits exceeding allowed (16 digits)
  expect(() => new PhoneNumberValueObject("phone", "+1234123456789012" as any)).toThrow(
        ValueObjectValidationError
      );
    });
  });

  it("throws ValueObjectValidationError when value is not a string or is null/undefined", () => {
    expect(() => new PhoneNumberValueObject("phone", 12345 as any)).toThrow(
      ValueObjectValidationError
    );

    expect(() => new PhoneNumberValueObject("phone", null as any)).toThrow(
      ValueObjectValidationError
    );

    expect(() => new PhoneNumberValueObject("phone", undefined as any)).toThrow(
      ValueObjectValidationError
    );
  });
});
