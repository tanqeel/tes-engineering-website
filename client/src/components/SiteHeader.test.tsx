import React from "react";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Router } from "wouter";
import SiteHeader from "./SiteHeader";

describe("SiteHeader", () => {
  it("uses in-app links so primary and mobile navigation do not trigger a full-page loader", () => {
    const source = readFileSync(
      fileURLToPath(new URL("./SiteHeader.tsx", import.meta.url)),
      "utf8"
    );

    expect(source).toContain('import { Link, useLocation } from "wouter"');
    expect(source).toContain("<Link");
    expect(source).toContain("tes-nav-indicator");
    expect(source).toContain("IntersectionObserver");
    expect(source).toContain("window.scrollY < window.innerHeight * 0.35");
    expect(source).toContain(
      '<a\n          className="group inline-flex items-center gap-3"'
    );
    expect(source).toContain('aria-label="Top Engineering Solutions home"');
    expect(source).toContain("<Link");
    expect(source.indexOf('label: "Client Reviews"')).toBeLessThan(
      source.indexOf('label: "About TES"')
    );
  });

  it("includes the approved Client Reviews destination in shared navigation", () => {
    const markup = renderToStaticMarkup(
      <Router ssrPath="/">
        <SiteHeader />
      </Router>
    );

    expect(markup).toContain("Client Reviews");
    expect(markup).toContain('href="/#reviews"');
    expect(markup).toContain("min-h-[4.75rem]");
    expect(markup).toContain("sm:min-h-20");
  });
});
