export class ResponseDto<T = any> {
  constructor(
    public readonly success: boolean,
    public readonly message: string,
    public readonly data?: T,
    public readonly code?: string
  ) {}

  get error() {
    return `${this.code}: ${this.message}`;
  }

  public static success<T>(message = "Request successful", data?: T) {
    return new ResponseDto<T>(true, message, data);
  }

  public static error<T>(message: string, code?: string, data?: T) {
    return new ResponseDto<T>(false, message, data, code);
  }
}
