import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import BrandMark, { TES_CLIENT_LOGO_SRC } from "./BrandMark";

describe("TES brand mark", () => {
  it("renders the exact approved client logo artwork with the TES wordmark", () => {
    const markup = renderToStaticMarkup(<BrandMark tone="dark" />);

    expect(markup).toContain(TES_CLIENT_LOGO_SRC);
    expect(markup).toContain(">TES<");
    expect(markup).toContain("TOP ENGINEERING SOLUTIONS");
    expect(markup).toContain("<img");
    expect(markup).not.toContain("<svg");
  });

  it("keeps the approved client logo and wordmark in the compact hero treatment", () => {
    const markup = renderToStaticMarkup(<BrandMark compact tone="light" />);

    expect(markup).toContain(TES_CLIENT_LOGO_SRC);
    expect(markup).toContain(">TES<");
    expect(markup).toContain("TOP ENGINEERING SOLUTIONS");
  });

  it("keeps the standalone approved logo accessible", () => {
    const markup = renderToStaticMarkup(<BrandMark iconOnly />);

    expect(markup).toContain("Top Engineering Solutions logo");
    expect(markup).toContain('alt="Top Engineering Solutions logo"');
  });
});
