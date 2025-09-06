import { ValueObjectValidationError } from "../errors/value-object.error";
import { ValueObject } from "./value-object";

export class EnumValueObject<T> extends ValueObject<{ value: T }> {
  constructor(field: string, value: T, enumType: Record<string, T>) {
    EnumValueObject.validate(field, value, enumType);
    super({ value });
  }

  static validate(field: string, value: any, enumType: Record<string, any>) {
    const enumValues = Object.values(enumType);
    if (!enumValues.includes(value)) {
      throw new ValueObjectValidationError(
        field,
        value,
        `Value must be one of the allowed enum values: ${enumValues.join(
          ", "
        )}.`
      );
    }
  }

  get value(): T {
    return this.props.value;
  }

  toString(): string {
    return String(this.value);
  }
}
