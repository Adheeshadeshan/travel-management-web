export class ApiError extends Error {
  constructor(
    message: string,
    public readonly path: string,
    public readonly status?: number, // undefined = API unreachable (no response)
    options?: ErrorOptions, // e.g. { cause } with the underlying network error
  ) {
    super(message, options);
    this.name = "ApiError";
  }
}
