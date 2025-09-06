import { ValueObjectValidationError } from "../errors/value-object.error";
import { ValueObject } from "./value-object";

export class StringValueObject extends ValueObject<{ value: string }> {
  constructor(field: string, value: string) {
    StringValueObject.validate(field, value);
    super({ value });
  }

  static validate(field: string, value: string) {
    if (typeof value !== "string") {
      throw new ValueObjectValidationError(
        field,
        value,
        "Value must be a string."
      );
    }
  }

  get value(): string {
    return (this as any).props.value;
  }

  toString(): string {
    return this.value;
  }
}
