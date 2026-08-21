import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import AIAssemblyExplainer from "./AIAssemblyExplainer";

describe("AIAssemblyExplainer", () => {
  it("labels the generic assembly image as AI-assisted and not a project or schedule", () => {
    const markup = renderToStaticMarkup(<AIAssemblyExplainer />);

    expect(markup).toContain(
      "/manus-storage/ai-assisted-structural-assembly-explainer_50e280ec.png"
    );
    expect(markup).toContain("AI-ASSISTED ILLUSTRATIVE VISUAL");
    expect(markup).toContain("It is not a TES project");
    expect(markup).toContain("construction schedule");
    expect(markup).toContain("verified client result");
  });
});
