import { z } from "zod";
import { getJson, getText } from "./client";

export const systemInfoSchema = z.object({
  name: z.string(),
  version: z.string(),
  environment: z.string(),
});
export type SystemInfo = z.infer<typeof systemInfoSchema>;

export const getSystemInfo = () => getJson("/api/v1/system/info", systemInfoSchema);

/** Resolves if ready (200); throws ApiError on 503 or when unreachable. */
export const checkReady = () => getText("/health/ready");
