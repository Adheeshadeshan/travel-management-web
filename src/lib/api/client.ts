import { z } from "zod";
import { getServerEnv } from "@/lib/env";
import { ApiError } from "./errors";

function buildUrl(path: string): string {
  const base = getServerEnv().API_BASE_URL.replace(/\/+$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${base}${cleanPath}`;
}

async function request(path: string): Promise<Response> {
  let res: Response;
  try {
    res = await fetch(buildUrl(path), {
      cache: "no-store", // check against node_modules/next/dist/docs for Next 16
      headers: { Accept: "application/json, text/plain" },
    });
  } catch (cause) {
    // Network failure: API stopped, wrong host, ECONNREFUSED
    throw new ApiError("API is unreachable", path, undefined, { cause });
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
