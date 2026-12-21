import { ApiError, checkReady, getSystemInfo } from "@/lib/api";

import type { ApiStatus } from "../types";

/** Asks the API whether it is ready and, if so, which version is running. Never throws. */
export async function getApiStatus(): Promise<ApiStatus> {
  try {
    await checkReady();
    const info = await getSystemInfo();
    return { state: "healthy", version: info.version, environment: info.environment };
  } catch (error) {
    console.error("API status check failed", error);

    if (error instanceof ApiError && error.status !== undefined) {
      return { state: "unhealthy", status: error.status };
    }
    const timedOut = error instanceof ApiError && error.timedOut;
    return { state: "unreachable", reason: timedOut ? "timeout" : "network" };
  }
}
