import { StringValueObject } from "./string.value-object";
import { ValueObjectValidationError } from "../errors/value-object.error";

export class PhoneNumberValueObject extends StringValueObject {
  constructor(field: string, value: string) {
    super(field, value);
    PhoneNumberValueObject.validate(field, value);
  }

  static validate(field: string, value: string): void {
    const phoneRegex = /^\+\d{1,3}\d{9,12}$/; // Example: +511234567890
    if (!phoneRegex.test(value)) {
      throw new ValueObjectValidationError(
        field,
        value,
        "Value must be a valid phone number with country code and proper length."
      );
    }
  }
}
