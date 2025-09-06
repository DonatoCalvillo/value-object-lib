import { ValueObjectValidationError } from "../errors/value-object.error";
import { StringValueObject } from "./string.value-object";

export class NonEmptyStringValueObject extends StringValueObject {
  constructor(field: string, value: string) {
    super(field, value);
    NonEmptyStringValueObject.validate(field, value);
  }

  static validate(field: string, value: string) {
    if (value.trim() === "") {
      throw new ValueObjectValidationError(
        field,
        value,
        "String cannot be empty."
      );
    }
  }
}
