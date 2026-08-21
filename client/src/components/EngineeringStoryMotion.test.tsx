import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import EngineeringStoryMotion from "./EngineeringStoryMotion";

describe("EngineeringStoryMotion", () => {
  it("retains semantic children in server-rendered markup before progressive motion enhancement", () => {
    const markup = renderToStaticMarkup(
      <EngineeringStoryMotion>
        <h1 data-tes-hero-reveal>Engineering built on precision.</h1>
      </EngineeringStoryMotion>
    );

    expect(markup).toContain("data-tes-motion-scope");
    expect(markup).toContain("Engineering built on precision.");
  });
});
