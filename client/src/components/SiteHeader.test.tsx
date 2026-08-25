import React from "react";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Router } from "wouter";
import { ThemeProvider } from "@/contexts/ThemeContext";
import SiteHeader from "./SiteHeader";

describe("SiteHeader", () => {
  it("uses in-app links to dedicated full-page destinations without a route-loading screen", () => {
    const source = readFileSync(
      fileURLToPath(new URL("./SiteHeader.tsx", import.meta.url)),
      "utf8"
    );

    expect(source).toContain('import { Link, useLocation } from "wouter"');
    expect(source).toContain("<Link");
    expect(source).toContain("tes-nav-indicator");
    expect(source).toContain(
      '<a\n          className="group inline-flex items-center gap-3"'
    );
    expect(source).toContain('aria-label="Top Engineering Solutions home"');
    expect(source).toContain('{ id: "home", label: "Home", route: "/" }');
    expect(source).toContain(
      '{ id: "services", label: "Services", route: "/services" }'
    );
    expect(source).toContain("href={item.route}");
    expect(source.indexOf('label: "Client Reviews"')).toBeLessThan(
      source.indexOf('label: "About TES"')
    );
    expect(source).toContain('setActiveId("home")');
    expect(source).toContain(
      'onClick={item.id === "home" ? handleHomeNavigation : undefined}'
    );
    expect(source).toContain("window.scrollTo({ top: 0, behavior:");
  });

  it("includes Home and direct full-page destinations in the light industrial navigation shell", () => {
    const markup = renderToStaticMarkup(
      <ThemeProvider defaultTheme="dark" switchable>
        <Router ssrPath="/">
          <SiteHeader />
        </Router>
      </ThemeProvider>
    );

    expect(markup).toContain("Home");
    expect(markup).toContain('href="/services"');
    expect(markup).toContain('href="/projects"');
    expect(markup).toContain('href="/process"');
    expect(markup).toContain('href="/reviews"');
    expect(markup).toContain('href="/about"');
    expect(markup).toContain('href="/contact"');
    expect(markup).toContain("min-h-[4.75rem]");
    expect(markup).toContain("sm:min-h-20");
    expect(markup).toContain("tes-header-status");
    expect(markup).toContain("TES / STEEL");
    expect(readFileSync(fileURLToPath(new URL("./SiteHeader.tsx", import.meta.url)), "utf8")).toContain("tes-mobile-nav-panel");
  });

  it("keeps navigation controls focused on routing and the quote action", () => {
    const source = readFileSync(
      fileURLToPath(new URL("./SiteHeader.tsx", import.meta.url)),
      "utf8"
    );

    expect(source).toContain("tes-header-status");
    expect(source).toContain("TES / STEEL");
    expect(source).toContain('className="tes-icon-control lg:hidden"');
    expect(source).not.toContain("ThemeToggle");
    expect(source).not.toContain("useTheme");
  });
});
