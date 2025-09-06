import { ValueObjectValidationError } from "../errors/value-object.error";
import { ValueObject } from "./value-object";

export class DateValueObject extends ValueObject<{ value: Date }> {
  constructor(field: string, value: Date) {
    DateValueObject.validate(field, value);
    super({ value });
  }

  static validate(field: string, value: Date) {
    if (!(value instanceof Date) || isNaN(value.getTime())) {
      throw new ValueObjectValidationError(field, value, "Invalid date.");
    }
  }

  get value(): Date {
    return this.props.value;
  }

  toString(): string {
    return String(this.value);
  }
}
