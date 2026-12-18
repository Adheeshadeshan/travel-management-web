import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import Home from "./page";

// ApiStatusSection is an async server component that calls the API; jsdom can't render it.
// Its states are covered by the ApiStatusCard tests.
vi.mock("@/features/system/components/api-status-section", () => ({
  ApiStatusSection: () => null,
  ApiStatusFallback: () => null,
}));

describe("Home page", () => {
  it("shows the product name as the main heading", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Travel Management" }),
    ).toBeInTheDocument();
  });

  it("shows sign-in as not yet available", () => {
    render(<Home />);

    expect(screen.getByRole("button", { name: /sign in/i })).toBeDisabled();
  });
});
