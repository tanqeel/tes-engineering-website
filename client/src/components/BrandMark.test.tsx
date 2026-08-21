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
});
