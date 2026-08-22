import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import BrandMark, {
  tesHeaderIconUrl,
  tesLogoDarkUrl,
  tesLogoUrl,
} from "./BrandMark";

describe("TES brand mark", () => {
  it("renders the client building-and-connection logo with the restored TES wordmark", () => {
    const markup = renderToStaticMarkup(<BrandMark tone="dark" />);
    expect(markup).toContain(tesLogoUrl);
    expect(markup).toContain(">TES<");
    expect(markup).toContain("TOP ENGINEERING SOLUTIONS");
    expect(markup).not.toContain("<svg");
  });

  it("keeps the client logo and restored wordmark in the compact hero treatment", () => {
    const markup = renderToStaticMarkup(<BrandMark compact tone="light" />);
    expect(markup).toContain(tesLogoDarkUrl);
    expect(markup).toContain(">TES<");
    expect(markup).toContain("TOP ENGINEERING SOLUTIONS");
  });

  it("uses the compact priority-loaded derivative for the shared light header", () => {
    const markup = renderToStaticMarkup(<BrandMark priority tone="dark" />);

    expect(markup).toContain(tesHeaderIconUrl);
    expect(markup).toContain('fetchPriority="high"');
    expect(markup).toContain('loading="eager"');
  });
});
