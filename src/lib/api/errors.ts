export type ApiErrorOptions = ErrorOptions & {
  /** True when the request was abandoned because it took longer than its timeout. */
  timedOut?: boolean;
};

export class ApiError extends Error {
  /** True when the API didn't answer in time (as opposed to refusing the connection). */
  public readonly timedOut: boolean;

  constructor(
    message: string,
    public readonly path: string,
    public readonly status?: number, // undefined = API unreachable (no response)
    { timedOut = false, ...options }: ApiErrorOptions = {}, // e.g. { cause } with the network error
  ) {
    super(message, options);
    this.name = "ApiError";
    this.timedOut = timedOut;
  }
}
