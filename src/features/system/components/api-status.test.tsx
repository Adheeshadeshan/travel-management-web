import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ApiStatusCard } from "./api-status";

describe("ApiStatusCard", () => {
  it("shows 'API healthy' with the version and environment when healthy", () => {
    render(
      <ApiStatusCard
        status={{ state: "healthy", version: "1.0.0.0", environment: "Development" }}
      />,
    );

    const status = screen.getByRole("status");
    expect(status).toHaveTextContent("API healthy");
    expect(status).toHaveTextContent("v1.0.0.0 · Development");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("shows an error with the status code when the API is unhealthy", () => {
    render(<ApiStatusCard status={{ state: "unhealthy", status: 503 }} />);

    const alert = screen.getByRole("alert");
    expect(alert).toHaveTextContent("API unavailable");
    expect(alert).toHaveTextContent(/status 503/);
    expect(screen.queryByText("API healthy")).not.toBeInTheDocument();
  });

  it("shows an error explaining the API could not be reached after a network failure", () => {
    render(<ApiStatusCard status={{ state: "unreachable", reason: "network" }} />);

    const alert = screen.getByRole("alert");
    expect(alert).toHaveTextContent("API unavailable");
    expect(alert).toHaveTextContent(/could not be reached/i);
    expect(screen.queryByText("API healthy")).not.toBeInTheDocument();
  });

  it("shows a 'taking too long' message, not 'could not be reached', after a timeout", () => {
    render(<ApiStatusCard status={{ state: "unreachable", reason: "timeout" }} />);

    const alert = screen.getByRole("alert");
    expect(alert).toHaveTextContent("API unavailable");
    expect(alert).toHaveTextContent(/taking too long to respond/i);
    expect(alert).toHaveTextContent(/database may be waking up/i);
    expect(alert).not.toHaveTextContent(/could not be reached/i);
  });
});
