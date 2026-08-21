import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import IllustrativeStructuralSequence from "./IllustrativeStructuralSequence";

describe("IllustrativeStructuralSequence", () => {
  it("labels the automatic sequence as illustrative and not a project programme", () => {
    const markup = renderToStaticMarkup(<IllustrativeStructuralSequence />);

    expect(markup).toContain(
      "/manus-storage/tes-structural-sequence-01-2d-context_ea91e051.png"
    );
    expect(markup).toContain("ILLUSTRATIVE STRUCTURAL SEQUENCE");
    expect(markup).toContain("not a project-specific construction programme");
    expect(markup).toContain("verified client result");
    expect(markup).toContain("PROCESS STAGE 01 / 04");
    expect(markup).toContain("Previous process stage");
    expect(markup).toContain("Next process stage");
    expect(markup).toContain("2D context");
    expect(markup).toContain("Detail context");
  });
});
