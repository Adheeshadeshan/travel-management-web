/**
 * What the home page knows about the API, decided on the server.
 * - healthy: /health/ready returned 2xx and /api/v1/system/info was valid
 * - unhealthy: the API answered, but with an error status (e.g. 503 when the database is down)
 * - unreachable: no usable response
 *   - timeout: the API didn't answer in time (e.g. the database is waking up)
 *   - network: the connection failed (API stopped, wrong host, network error)
 */
export type ApiStatus =
  | { state: "healthy"; version: string; environment: string }
  | { state: "unhealthy"; status: number }
  | { state: "unreachable"; reason: "timeout" | "network" };
