import { Suspense } from "react";

import { Button } from "@/components/ui/button";
import {
  ApiStatusFallback,
  ApiStatusSection,
} from "@/features/system/components/api-status-section";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8 text-center">
      <div className="space-y-2">
        <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
          Staff portal
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Travel Management</h1>
        <p className="text-muted-foreground max-w-md">
          Manage customers, travel packages, bookings and payments for your agency.
        </p>
      </div>
      <Button disabled>Sign in (coming soon)</Button>
      {/* Uncached fetch: must stream behind Suspense with cacheComponents enabled */}
      <Suspense fallback={<ApiStatusFallback />}>
        <ApiStatusSection />
      </Suspense>
    </main>
  );
}
