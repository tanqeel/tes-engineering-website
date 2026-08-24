import { renderToStaticMarkup } from "react-dom/server";
import React from "react";
import { describe, expect, it } from "vitest";
import { Router } from "wouter";
import { ThemeProvider } from "@/contexts/ThemeContext";
import ServicesIndex from "./ServicesIndex";
import { serviceDetails } from "./ServicePage";

describe("ServicesIndex", () => {
  it("provides a dedicated overview with routes to every published service page", () => {
    const markup = renderToStaticMarkup(
      <ThemeProvider defaultTheme="dark" switchable>
        <Router ssrPath="/services">
          <ServicesIndex />
        </Router>
      </ThemeProvider>
    );

    expect(markup).toContain("TES services");
    expect(markup).toContain("Choose a technical delivery path.");
    expect(markup).toContain('href="/services/structural-steel-detailing"');
    expect(markup).toContain('href="/services/3d-modeling"');
    expect(markup).toContain('href="/services/fabrication-ready-output"');
    expect(markup).toContain('href="/services/connection-detailing"');
    expect(
      markup
    ).toContain('href="/services/general-arrangement-erection-drawings"');
    expect(markup).toContain('href="/services/fabrication-drawings"');
    expect(markup).toContain('href="/services/as-built-drawings"');
    expect(markup).toContain('href="/services/bom-material-lists"');
    expect(markup).toContain('href="/services/full-trade-takeoffs"');
    expect(Object.keys(serviceDetails)).toHaveLength(12);
  });
});
