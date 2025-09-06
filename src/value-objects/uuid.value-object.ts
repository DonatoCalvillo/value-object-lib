import { ValueObjectValidationError } from "../errors/value-object.error";
import { StringValueObject } from "./string.value-object";

export class UUIDValueObject extends StringValueObject {
  constructor(field: string, value: string) {
    super(field, value);
    UUIDValueObject.validate(field, value);
  }

  static validate (field: string, value: string) {
    if (
      !value ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
        value,
      )
    ) {
      throw new ValueObjectValidationError(
        field,
        value,
        'Invalid UUID format.',
      );
    }
  }
}
