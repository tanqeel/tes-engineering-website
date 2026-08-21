import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import BrandMark from "./BrandMark";

describe("TES brand mark", () => {
  it("renders an integrated transparent engineering monogram with the TES lockup", () => {
    const markup = renderToStaticMarkup(<BrandMark tone="dark" />);
    expect(markup).toContain('viewBox="0 0 96 54"');
    expect(markup).toContain(">TES</text>");
    expect(markup).toContain("TOP ENGINEERING SOLUTIONS");
    expect(markup).not.toContain("<img");
  });

  it("can render the building mark without the TES wordmark for standalone hero use", () => {
    const markup = renderToStaticMarkup(<BrandMark iconOnly tone="light" />);
    expect(markup).toContain('viewBox="0 0 38 54"');
    expect(markup).not.toContain(">TES</text>");
    expect(markup).not.toContain("TOP ENGINEERING SOLUTIONS");
  });
});
