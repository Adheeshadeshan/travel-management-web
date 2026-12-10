import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Home from "./page";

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
