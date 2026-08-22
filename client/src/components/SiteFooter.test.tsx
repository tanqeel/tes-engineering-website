import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import SiteFooter from "./SiteFooter";

describe("TES site footer", () => {
  it("states worldwide availability without limiting TES service to named markets", () => {
    const markup = renderToStaticMarkup(<SiteFooter />);

    expect(markup).toContain("project teams worldwide");
    expect(markup).not.toContain("USA");
    expect(markup).not.toContain("Australia");
    expect(markup).not.toContain("New Zealand");
    expect(markup).not.toContain("the UK");
  });
});
