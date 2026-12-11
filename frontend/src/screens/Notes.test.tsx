import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import Notes from "./Notes";

const renderNotes = () =>
  render(
    <MemoryRouter>
      <Notes />
    </MemoryRouter>,
  );

describe("Notes screen", () => {
  it("[AC-001] renders the notes screen directly, with no credential prompt", () => {
    renderNotes();
    expect(screen.getByText("Write a note")).toBeInTheDocument();
    expect(screen.getAllByText("Notes.").length).toBeGreaterThan(0);
    expect(screen.queryByLabelText(/password/i)).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /sign in/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /log in/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /register/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /create account/i })).not.toBeInTheDocument();
  });

  it("[AC-002] renders no account, sign-in, or user-profile controls", () => {
    renderNotes();
    expect(
      screen.queryByRole("link", { name: /account|profile|sign in|log in|log out|sign out/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /account|profile|sign in|log in|log out|sign out/i }),
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/sign in/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/log in/i)).not.toBeInTheDocument();
  });

  it("[AC-006] never shows a payment, billing, or upgrade prompt", () => {
    renderNotes();
    expect(
      screen.queryByText(/pay|payment|billing|upgrade|subscri|checkout|free trial|paid plan/i),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /pay|upgrade|subscribe|checkout/i }),
    ).not.toBeInTheDocument();
  });
});
