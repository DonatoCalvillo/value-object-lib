import { DomainError } from "./domain.error";

export class ValueObjectValidationError extends DomainError {
  public readonly code: string = "E-WORKER";

  constructor(field: string, value: any, message: string) {
    super(
      `Validation failed for field "${field}" with value "${value}": ${message}`
    );
  }
}
