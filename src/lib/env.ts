import { z } from "zod";

/**
 * Server-side environment variables, validated once at startup.
 * Import this only from server code (server components, route handlers, server actions):
 * these values are never sent to the browser.
 */
const serverEnvSchema = z.object({
  API_BASE_URL: z.url().describe("Base URL of travel-management-api, e.g. http://localhost:5080"),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

export function parseServerEnv(source: Record<string, string | undefined>): ServerEnv {
  const result = serverEnvSchema.safeParse(source);
  if (!result.success) {
    const details = z.prettifyError(result.error);
    throw new Error(`Invalid server environment variables:\n${details}`);
  }
  return result.data;
}

let cached: ServerEnv | undefined;

export function getServerEnv(): ServerEnv {
  cached ??= parseServerEnv(process.env);
  return cached;
}
