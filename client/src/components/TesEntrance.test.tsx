import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import TesEntrance from "./TesEntrance";

describe("TesEntrance", () => {
  it("renders the TES brand lockup and tagline when the first-visit entrance is open", () => {
    const markup = renderToStaticMarkup(<TesEntrance forceOpen />);

    expect(markup).toContain("TOP ENGINEERING SOLUTIONS");
    expect(markup).toContain("Engineering built on precision.");
    expect(markup).toContain('role="status"');
  });
});
