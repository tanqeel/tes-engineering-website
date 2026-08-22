import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import SiteHeader from "./SiteHeader";

describe("SiteHeader", () => {
  it("includes the approved Client Reviews destination in shared navigation", () => {
    const markup = renderToStaticMarkup(<SiteHeader />);

    expect(markup).toContain("Client Reviews");
    expect(markup).toContain('href="/reviews"');
    expect(markup).toContain("min-h-[4.75rem]");
    expect(markup).toContain("sm:min-h-20");
  });
});
