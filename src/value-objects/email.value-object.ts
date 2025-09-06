import { ValueObjectValidationError } from "../errors/value-object.error";
import { StringValueObject } from "./string.value-object";

export class EmailValueObject extends StringValueObject {
  constructor(field: string, value: string) {
    super(field, value);
    EmailValueObject.validate(field, value);
  }

  static validate(field: string, value: string) {
    StringValueObject.validate(field, value);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      throw new ValueObjectValidationError(
        field,
        value,
        "Value must be a valid email address."
      );
    }
  }
}
