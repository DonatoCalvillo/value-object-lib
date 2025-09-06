import { ValueObjectValidationError } from "../errors/value-object.error";
import { ValueObject } from "./value-object";

export class BooleanValueObject extends ValueObject<{ value: boolean }> {
  constructor(field: string, value: boolean) {
    BooleanValueObject.validate(field, value);
    super({ value });
  }

  get value(): boolean {
    return this.props.value;
  }

  toString(): string {
    return String(this.value);
  }

  static validate(field: string, value: boolean) {
    if (typeof value !== "boolean") {
      throw new ValueObjectValidationError(
        field,
        value,
        "Value must be a boolean."
      );
    }
  }
}
