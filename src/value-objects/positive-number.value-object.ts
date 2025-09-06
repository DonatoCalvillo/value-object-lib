import { ValueObjectValidationError } from '../errors/value-object.error';
import { NumberValueObject } from './number.value-object';

export class PositiveNumberValueObject extends NumberValueObject {
  constructor(field: string, value: number) {
    super(field, value);
    PositiveNumberValueObject.validate(field, value);
  }

  static validate(field: string, value: number): void {
    if (value <= 0) {
      throw new ValueObjectValidationError(
        field,
        value,
        'Number must be positive.',
      );
    }
  }
}
