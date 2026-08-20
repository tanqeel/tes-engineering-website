import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import BrandMark, { tesLogoUrl } from "./BrandMark";

describe("TES brand mark", () => {
  it("renders the official logo with the TES and Top Engineering Solutions lockup", () => {
    const markup = renderToStaticMarkup(<BrandMark tone="dark" />);
    expect(markup).toContain(tesLogoUrl);
    expect(markup).toContain(">TES<");
    expect(markup).toContain("TOP ENGINEERING SOLUTIONS");
  });
});
