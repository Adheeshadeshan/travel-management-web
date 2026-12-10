import { describe, expect, it } from "vitest";

import { parseServerEnv } from "./env";

describe("parseServerEnv", () => {
  it("accepts a valid API base URL", () => {
    expect(parseServerEnv({ API_BASE_URL: "http://localhost:5080" })).toEqual({
      API_BASE_URL: "http://localhost:5080",
    });
  });

  it("rejects a missing API base URL with a readable error", () => {
    expect(() => parseServerEnv({})).toThrow(/API_BASE_URL/);
  });

  it("rejects a value that is not a URL", () => {
    expect(() => parseServerEnv({ API_BASE_URL: "not-a-url" })).toThrow(/API_BASE_URL/);
  });
});
