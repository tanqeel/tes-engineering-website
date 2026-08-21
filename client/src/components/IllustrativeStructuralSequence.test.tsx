import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import IllustrativeStructuralSequence from "./IllustrativeStructuralSequence";

describe("IllustrativeStructuralSequence", () => {
  it("renders the accessible structural delivery sequence", () => {
    const markup = renderToStaticMarkup(<IllustrativeStructuralSequence />);

    expect(markup).toContain(
      "/manus-storage/tes-structural-sequence-01-2d-context_ea91e051.png"
    );
    expect(markup).toContain("STRUCTURAL DELIVERY SEQUENCE");
    expect(markup).toContain("drafting, coordinated model, and detail context");
    expect(markup).toContain("PROCESS STAGE 01 / 04");
    expect(markup).toContain("Previous process stage");
    expect(markup).toContain("Next process stage");
    expect(markup).toContain("2D context");
    expect(markup).toContain("Detail context");
  });
});
