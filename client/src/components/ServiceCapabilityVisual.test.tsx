import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import ServiceCapabilityVisual from "./ServiceCapabilityVisual";

describe("ServiceCapabilityVisual", () => {
  it("uses an illustrative boundary and keeps real project evidence separate", () => {
    const markup = renderToStaticMarkup(
      <ServiceCapabilityVisual serviceSlug="3d-modeling" />
    );

    expect(markup).toContain("ILLUSTRATIVE CAPABILITY VIEW");
    expect(markup).toContain("Model coordination context");
    expect(markup).toContain("not a project-specific technical record");
    expect(markup).toContain(
      "Relevant public project evidence is presented separately below"
    );
    expect(markup).toContain(
      "/manus-storage/tes-service-model-coordination-explainer_47647bdd.png"
    );
  });

  it("does not render for an unpublished service key", () => {
    expect(
      renderToStaticMarkup(<ServiceCapabilityVisual serviceSlug="unknown" />)
    ).toBe("");
  });
});
