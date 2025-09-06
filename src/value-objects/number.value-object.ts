import { ValueObjectValidationError } from '../errors/value-object.error';
import { ValueObject } from './value-object';

export class NumberValueObject extends ValueObject<{ value: number }> {
  constructor(field: string, value: number) {
    NumberValueObject.validate(field, value);
    super({ value });
  }

  static validate(field: string, value: number) {
    // Reject non-number, NaN, and infinite values
    if (typeof value !== 'number' || !Number.isFinite(value)) {
      throw new ValueObjectValidationError(field, value, 'Value must be a valid number.');
    }
  }

  get value(): number {
    return this.props.value;
  }

  toString(): string {
    return String(this.value);
  }
}
