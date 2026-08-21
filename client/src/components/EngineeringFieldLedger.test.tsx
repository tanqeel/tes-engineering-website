import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import EngineeringFieldLedger from "./EngineeringFieldLedger";

describe("EngineeringFieldLedger", () => {
  it("renders the selected project context and accessible media selectors", () => {
    const markup = renderToStaticMarkup(
      <EngineeringFieldLedger
        activeIndex={1}
        onSelect={() => undefined}
        media={[
          {
            id: "workflow",
            type: "video",
            title: "Workflow study",
            detail: "Representative technical sequence",
            src: "/workflow.mp4",
          },
          {
            id: "project-output",
            type: "image",
            title: "Structural frame",
            detail: "Approved project-output derivative",
            src: "/frame.webp",
          },
        ]}
      />
    );

    expect(markup).toContain("FIELD SHEET / 001");
    expect(markup).toContain("STRUCTURAL STEEL");
    expect(markup).toContain("PROJECT OUTPUT");
    expect(markup).toContain("Structural frame");
    expect(markup).toContain('aria-label="Show Structural frame"');
    expect(markup).toContain('aria-pressed="true"');
  });
});
