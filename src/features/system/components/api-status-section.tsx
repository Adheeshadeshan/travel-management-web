import { getApiStatus } from "../api/get-api-status";
import { ApiStatusCard } from "./api-status";

/** Server component: fetches the API status at request time. Render it inside <Suspense>. */
export async function ApiStatusSection() {
  const status = await getApiStatus();
  return <ApiStatusCard status={status} />;
}

export function ApiStatusFallback() {
  return (
    <p role="status" className="text-muted-foreground text-sm">
      Checking API status…
    </p>
  );
}
