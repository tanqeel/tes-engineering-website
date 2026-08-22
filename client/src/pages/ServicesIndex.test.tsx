import { renderToStaticMarkup } from "react-dom/server";
import React from "react";
import { describe, expect, it } from "vitest";
import { Router } from "wouter";
import ServicesIndex from "./ServicesIndex";

describe("ServicesIndex", () => {
  it("provides a dedicated overview with routes to every published service page", () => {
    const markup = renderToStaticMarkup(
      <Router ssrPath="/services">
        <ServicesIndex />
      </Router>
    );

    expect(markup).toContain("TES services");
    expect(markup).toContain("Choose a technical delivery path.");
    expect(markup).toContain('href="/services/structural-steel-detailing"');
    expect(markup).toContain('href="/services/3d-modeling"');
    expect(markup).toContain('href="/services/fabrication-ready-output"');
  });
});
