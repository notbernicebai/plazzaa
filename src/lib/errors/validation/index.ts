type ValidationErrorDetails = {
  id: string
  name: string
}

export class ValidationError extends Error {
  details: { name: string; id: string }

  constructor(message: string, details: ValidationErrorDetails) {
    super(message)
    this.details = details
  }

  static failure<T extends unknown>(
    value: T | ValidationError,
  ): value is ValidationError {
    return value instanceof ValidationError
  }

  static success<T extends unknown>(value: T | ValidationError): value is T {
    return !(value instanceof ValidationError)
  }
}
