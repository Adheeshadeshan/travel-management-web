import type { ApiStatus } from "../types";

type ApiStatusCardProps = {
  status: ApiStatus;
};

/** Shows the API's health. Presentational only: the caller fetches and passes the status in. */
export function ApiStatusCard({ status }: ApiStatusCardProps) {
  if (status.state === "healthy") {
    return (
      <div role="status" className="bg-card flex items-center gap-3 rounded-lg border px-4 py-3">
        <span aria-hidden className="size-2.5 rounded-full bg-emerald-500" />
        <div className="text-left">
          <p className="font-medium">API healthy</p>
          <p className="text-muted-foreground text-sm">
            v{status.version} · {status.environment}
          </p>
        </div>
      </div>
    );
  }

  const detail = errorDetail(status);

  return (
    <div
      role="alert"
      className="border-destructive/50 bg-destructive/10 flex items-center gap-3 rounded-lg border px-4 py-3"
    >
      <span aria-hidden className="bg-destructive size-2.5 rounded-full" />
      <div className="text-left">
        <p className="text-destructive font-medium">API unavailable</p>
        <p className="text-muted-foreground text-sm">{detail}</p>
      </div>
    </div>
  );
}

/** The sentence under "API unavailable": what went wrong and what to check. */
function errorDetail(status: Exclude<ApiStatus, { state: "healthy" }>): string {
  if (status.state === "unhealthy") {
    return `The API responded with status ${status.status}. A dependency such as the database may be down.`;
  }
  if (status.reason === "timeout") {
    return "The API is taking too long to respond. The database may be waking up. Try again in a moment.";
  }
  return "The API could not be reached. Check that it is running and that API_BASE_URL is correct.";
}
