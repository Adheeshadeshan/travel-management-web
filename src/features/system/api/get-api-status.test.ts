// @vitest-environment node
// Server-side code: run in Node (real Response/fetch types), not jsdom.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getApiStatus } from "./get-api-status";

const BASE_URL = "http://api.test";

const systemInfo = {
  name: "Travel Management API",
  version: "1.0.0.0",
  environment: "Development",
};

/** Stubs global fetch, answering each API path with the given Response (or rejecting). */
function mockFetch(routes: Record<string, () => Response | Promise<Response>>) {
  const fetchMock = vi.fn(async (input: string | URL | Request) => {
    const url = new URL(input instanceof Request ? input.url : input);
    const route = routes[url.pathname];
    if (!route) throw new Error(`Unexpected fetch: ${url.href}`);
    return route();
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

describe("getApiStatus", () => {
  beforeEach(() => {
    vi.stubEnv("API_BASE_URL", BASE_URL);
    // getApiStatus logs failures; keep test output clean.
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("returns healthy with version and environment when the API is ready", async () => {
    const fetchMock = mockFetch({
      "/health/ready": () => new Response("Healthy", { status: 200 }),
      "/api/v1/system/info": () => Response.json(systemInfo),
    });

    await expect(getApiStatus()).resolves.toEqual({
      state: "healthy",
      version: "1.0.0.0",
      environment: "Development",
    });
    expect(fetchMock).toHaveBeenCalledWith(`${BASE_URL}/health/ready`, expect.anything());
    expect(fetchMock).toHaveBeenCalledWith(`${BASE_URL}/api/v1/system/info`, expect.anything());
  });

  it("returns unhealthy with the status code when the readiness check fails", async () => {
    mockFetch({
      "/health/ready": () => new Response("Unhealthy", { status: 503 }),
      "/api/v1/system/info": () => Response.json(systemInfo),
    });

    await expect(getApiStatus()).resolves.toEqual({ state: "unhealthy", status: 503 });
  });

  it("returns unreachable for a network failure when the API cannot be reached", async () => {
    mockFetch({
      "/health/ready": () => Promise.reject(new TypeError("fetch failed")),
    });

    await expect(getApiStatus()).resolves.toEqual({ state: "unreachable", reason: "network" });
    expect(console.error).toHaveBeenCalled();
  });

  it("returns unreachable for a timeout when the readiness check takes too long", async () => {
    mockFetch({
      "/health/ready": () =>
        Promise.reject(
          new DOMException("The operation was aborted due to timeout", "TimeoutError"),
        ),
    });

    await expect(getApiStatus()).resolves.toEqual({ state: "unreachable", reason: "timeout" });
  });
});
