// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// getServerEnv() caches the env on first use, so import fresh modules after stubbing it.
async function loadClient() {
  vi.resetModules();
  const client = await import("./client");
  const { ApiError } = await import("./errors");
  return { ...client, ApiError };
}

describe("api client", () => {
  beforeEach(() => {
    vi.stubEnv("API_BASE_URL", "http://api.test");
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("sends a timeout signal with every request", async () => {
    const fetchMock = vi.fn(async () => new Response("Healthy"));
    vi.stubGlobal("fetch", fetchMock);
    const { getText } = await loadClient();

    await getText("/health/ready");

    expect(fetchMock).toHaveBeenCalledWith(
      "http://api.test/health/ready",
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
  });

  it("throws an ApiError without a status when the request times out", async () => {
    const timeout = new DOMException("The operation was aborted due to timeout", "TimeoutError");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(timeout));
    const { getText, ApiError, REQUEST_TIMEOUT_MS } = await loadClient();

    const error = await getText("/health/ready").catch((e: unknown) => e);

    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({
      status: undefined,
      message: `API did not respond within ${REQUEST_TIMEOUT_MS} ms`,
      cause: timeout,
    });
  });

  it("reports an invalid API_BASE_URL as a config error, not as unreachable", async () => {
    vi.stubEnv("API_BASE_URL", "not-a-url");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const { getText, ApiError } = await loadClient();

    const error = await getText("/health/ready").catch((e: unknown) => e);

    expect(error).not.toBeInstanceOf(ApiError);
    expect(error).toBeInstanceOf(Error);
    expect((error as Error).message).toMatch(/Invalid server environment variables/);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
