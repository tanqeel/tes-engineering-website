import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import BrandMark, { TesBrandSymbol } from "./BrandMark";

describe("TES brand mark", () => {
  it("renders a native building-and-connection symbol with the TES wordmark", () => {
    const markup = renderToStaticMarkup(<BrandMark tone="dark" />);

    expect(markup).toContain("tes-brand-symbol");
    expect(markup).toContain(">TES<");
    expect(markup).toContain("TOP ENGINEERING SOLUTIONS");
    expect(markup).not.toContain("<img");
  });

  it("keeps the client logo and restored wordmark in the compact hero treatment", () => {
    const markup = renderToStaticMarkup(<BrandMark compact tone="light" />);

    expect(markup).toContain("tes-brand-symbol");
    expect(markup).toContain(">TES<");
    expect(markup).toContain("TOP ENGINEERING SOLUTIONS");
  });

  it("keeps the standalone symbol accessible when it carries its own label", () => {
    const markup = renderToStaticMarkup(
      <TesBrandSymbol title="Top Engineering Solutions logo" />
    );

    expect(markup).toContain("Top Engineering Solutions logo");
    expect(markup).toContain('role="img"');
  });
});
