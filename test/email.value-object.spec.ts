import { EmailValueObject } from "../src/value-objects/email.value-object";
import { ValueObjectValidationError } from "../src/errors/value-object.error";

describe("EmailValueObject", () => {
  it("creates with a valid email and exposes value/toString/toJSON", () => {
    const vo = new EmailValueObject("email", "user@example.com");

    expect(vo.value).toBe("user@example.com");
    expect(vo.toString()).toBe("user@example.com");
    expect(vo.toJSON()).toEqual({ value: "user@example.com" });
  });

  it("equals compares two email value objects correctly", () => {
    const a = new EmailValueObject("email", "same@domain.test");
    const b = new EmailValueObject("email", "same@domain.test");
    const c = new EmailValueObject("email", "other@domain.test");

    expect(a.equals(b)).toBe(true);
    expect(a.equals(c)).toBe(false);
  });

  it("throws ValueObjectValidationError for invalid email format", () => {
    expect(() => new EmailValueObject("email", "not-an-email")).toThrow(
      ValueObjectValidationError
    );

    try {
      // trigger to inspect the message
      new EmailValueObject("email", "not-an-email");
    } catch (err: any) {
      expect(String(err)).toContain("valid email address");
    }
  });

  it("throws ValueObjectValidationError when value is not a string (reuses StringValueObject validation)", () => {
    expect(() => new EmailValueObject("email", 123 as any)).toThrow(
      ValueObjectValidationError
    );

    try {
      // trigger to inspect the message
      new EmailValueObject("email", 123 as any);
    } catch (err: any) {
      expect(String(err)).toContain("Value must be a string");
    }
  });
});
