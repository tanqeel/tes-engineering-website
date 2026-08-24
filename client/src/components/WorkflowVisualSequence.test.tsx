import { renderToStaticMarkup } from "react-dom/server";
import React from "react";
import { describe, expect, it } from "vitest";
import WorkflowVisualSequence from "./WorkflowVisualSequence";

describe("WorkflowVisualSequence", () => {
  it("renders a four-stage visual workflow without the thin video module", () => {
    const markup = renderToStaticMarkup(<WorkflowVisualSequence />);

    expect(markup).toContain("WORKFLOW SEQUENCE · 01");
    expect(markup).toContain("Structural context");
    expect(markup).toContain("Model coordination");
    expect(markup).toContain("Detail package");
    expect(markup).toContain("Fabrication data");
    expect(markup).toContain("Pause workflow visual sequence");
    expect(markup).toContain("tes-sequence-dot");
    expect(markup).toContain("tes-icon-control");
    expect(markup).not.toContain("<video");
  });
});
