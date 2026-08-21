import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import ServiceCapabilityVisual from "./ServiceCapabilityVisual";

describe("ServiceCapabilityVisual", () => {
  it("uses concise public capability language and keeps real project work separate", () => {
    const markup = renderToStaticMarkup(
      <ServiceCapabilityVisual serviceSlug="3d-modeling" />
    );

    expect(markup).toContain("SERVICE CAPABILITY");
    expect(markup).toContain("Model and detailing context");
    expect(markup).toContain("Relevant public project work is presented below");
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
