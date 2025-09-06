import { UUIDValueObject } from "../src/value-objects/uuid.value-object";
import { ValueObjectValidationError } from "../src/errors/value-object.error";

describe("UUIDValueObject", () => {
  it("creates with a valid UUID and exposes value/toString/toJSON", () => {
    const id = "550e8400-e29b-41d4-a716-446655440000";
    const vo = new UUIDValueObject("id", id);

    expect(vo.value).toBe(id);
    expect(vo.toString()).toBe(id);
    expect(vo.toJSON()).toEqual({ value: id });
  });

  it("equals compares two UUID value objects correctly", () => {
    const a = new UUIDValueObject("id", "550e8400-e29b-41d4-a716-446655440000");
    const b = new UUIDValueObject("id", "550e8400-e29b-41d4-a716-446655440000");
    const c = new UUIDValueObject("id", "11111111-1111-4111-8111-111111111111");

    expect(a.equals(b)).toBe(true);
    expect(a.equals(c)).toBe(false);
    expect(a.equals(undefined)).toBe(false);
  });

  it("is case sensitive for equality (regex accepts either case but value is stored as-is)", () => {
    const lower = "550e8400-e29b-41d4-a716-446655440000";
    const upper = lower.toUpperCase();

    // both are valid UUIDs
    const a = new UUIDValueObject("id", lower);
    const b = new UUIDValueObject("id", upper);

    // regex validation allows both, but stored strings differ
    expect(a.value).toBe(lower);
    expect(b.value).toBe(upper);
    expect(a.equals(b)).toBe(false);
  });

  it("throws ValueObjectValidationError for invalid UUID format and message contains reason", () => {
    expect(() => new UUIDValueObject("id", "not-a-uuid")).toThrow(
      ValueObjectValidationError
    );

    try {
      new UUIDValueObject("id", "not-a-uuid");
    } catch (err: any) {
      expect(String(err)).toContain("Invalid UUID format");
    }
  });

  it("throws ValueObjectValidationError when value is not a string (inherited StringValueObject validation)", () => {
    expect(() => new UUIDValueObject("id", 123 as any)).toThrow(
      ValueObjectValidationError
    );

    try {
      new UUIDValueObject("id", 123 as any);
    } catch (err: any) {
      expect(String(err)).toContain("Value must be a string");
    }
  });

  it("throws ValueObjectValidationError when value is null or undefined", () => {
    expect(() => new UUIDValueObject("id", null as any)).toThrow(
      ValueObjectValidationError
    );

    expect(() => new UUIDValueObject("id", undefined as any)).toThrow(
      ValueObjectValidationError
    );
  });
});
