import { z } from "zod";
import { getServerEnv } from "@/lib/env";
import { ApiError } from "./errors";

function buildUrl(path: string): string {
  const base = getServerEnv().API_BASE_URL.replace(/\/+$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${base}${cleanPath}`;
}

/** Give up on a request after this long, so a hanging API can't stall the page. */
export const REQUEST_TIMEOUT_MS = 5_000;

async function request(path: string): Promise<Response> {
  // Outside the try: a missing or invalid API_BASE_URL is a config error, not a network failure.
  const url = buildUrl(path);

  let res: Response;
  try {
    res = await fetch(url, {
      cache: "no-store", // fresh on every request
      headers: { Accept: "application/json, text/plain" },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (cause) {
    // Network failure (API stopped, wrong host, ECONNREFUSED) or timeout (TimeoutError)
    const timedOut = cause instanceof DOMException && cause.name === "TimeoutError";
    const message = timedOut
      ? `API did not respond within ${REQUEST_TIMEOUT_MS} ms`
      : "API is unreachable";
    throw new ApiError(message, path, undefined, { cause });
  }

  if (!res.ok) {
    throw new ApiError(`API returned ${res.status}`, path, res.status);
  }
  return res;
}

/** GET a JSON endpoint and validate it with a zod schema. */
export async function getJson<T>(path: string, schema: z.ZodType<T>): Promise<T> {
  const res = await request(path);
  const data: unknown = await res.json();
  const parsed = schema.safeParse(data);
  if (!parsed.success) {
    throw new ApiError("API response had an unexpected shape", path, res.status);
  }
  return parsed.data;
}

/** GET a plain-text endpoint (e.g. /health/ready returns "Healthy"). */
export async function getText(path: string): Promise<string> {
  const res = await request(path);
  return res.text();
}
