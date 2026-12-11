import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import App from "./App";

describe("App", () => {
  it("renders without crashing and shows the first screen's nav link", () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );
    // getAllByText, not getByText: the first screen's page content may repeat
    // the text its nav link carries, and two matches must not fail the smoke test.
    expect(screen.getAllByText("Notes").length).toBeGreaterThan(0);
  });

  it("[AC-001] lands straight on the Notes screen with no credential prompt, for any entry path", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByText("Write a note")).toBeInTheDocument();
    expect(screen.queryByLabelText(/password/i)).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /sign in/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /log in/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /register/i })).not.toBeInTheDocument();
  });

  it("[AC-001] redirects an unknown path straight to the Notes screen, not a login screen", () => {
    render(
      <MemoryRouter initialEntries={["/some/unknown/path"]}>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByText("Write a note")).toBeInTheDocument();
  });

  it("[AC-002] shows no account, sign-in, or user-profile controls anywhere in the shell", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>,
    );
    expect(
      screen.queryByRole("link", { name: /account|profile|sign in|log in|log out|sign out/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /account|profile|sign in|log in|log out|sign out/i }),
    ).not.toBeInTheDocument();
  });
});
