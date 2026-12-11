import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import About from "./About";

const renderAbout = () =>
  render(
    <MemoryRouter>
      <About />
    </MemoryRouter>,
  );

describe("About this app screen", () => {
  it("[AC-006] never shows a payment, billing, or upgrade prompt", () => {
    renderAbout();
    expect(screen.queryByText(/subscri|checkout|paid plan/i)).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /^(pay now|upgrade|subscribe|checkout)$/i }),
    ).not.toBeInTheDocument();
  });

  it("[AC-006] states plainly that the app is free with no payments", () => {
    renderAbout();
    expect(screen.getByText(/Free, with nothing to buy/i)).toBeInTheDocument();
    expect(
      screen.getByText(
        /No plan, no trial counter, no card details, no upgrade screen anywhere in the app\./i,
      ),
    ).toBeInTheDocument();
  });
});
