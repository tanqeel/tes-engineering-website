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
    expect(markup).toContain("tes-service-index-card");
    expect(markup).toContain("tes-service-structural-design-v2_dca9f5cf.jpg");
    expect(markup).toContain("tes-service-full-trade-takeoffs-v2_49ab592f.jpg");
    expect(markup.match(/data-mobile-active/g) ?? []).toHaveLength(0);
    expect(Object.keys(serviceDetails)).toHaveLength(12);
    expect(Object.values(serviceDetails).map(detail => detail.name)).toEqual([
      "Structural Steel Design",
      "3D Steel Modeling & Detailing",
      "Steel Detailing & Shop Drawings",
      "Quantity Takeoff, BOQ & Material Estimation",
      "Steel Cost Estimation & Procurement Support",
      "Fabrication Data & CNC Outputs",
      "Connection Detailing",
      "General Arrangement & Erection Drawings",
      "Fabrication Drawings",
      "As-Built Drawings",
      "BOM & Material Lists",
      "Full Trade Takeoffs",
    ]);
  });
});
