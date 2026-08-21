import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import BrandMark, { tesLogoUrl } from "./BrandMark";

describe("TES brand mark", () => {
  it("renders only the exact supplied client logo artwork without custom wordmarks or monograms", () => {
    const markup = renderToStaticMarkup(<BrandMark tone="dark" />);
    expect(markup).toContain(tesLogoUrl);
    expect(markup).toContain('alt="Top Engineering Solutions"');
    expect(markup).not.toContain("TOP ENGINEERING SOLUTIONS</span>");
    expect(markup).not.toContain("<svg");
  });

  it("keeps the same supplied artwork in the smaller hero placement", () => {
    const markup = renderToStaticMarkup(<BrandMark iconOnly tone="light" />);
    expect(markup).toContain(tesLogoUrl);
    expect(markup).toContain("w-10");
  });
});
