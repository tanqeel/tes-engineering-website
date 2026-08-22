import { describe, expect, it } from "vitest";
import { illustrativeCoordinationVisual } from "./illustrativeVisuals";

describe("illustrative coordination visual", () => {
  it("keeps the generated engineering context visual separate from project evidence", () => {
    expect(illustrativeCoordinationVisual).toMatchObject({
      src: "/manus-storage/structural-coordination-context_ed169e9a.png",
      caption: "Illustrative coordination context",
      kind: "illustrative",
    });
    expect(illustrativeCoordinationVisual.alt).toContain("Illustrative");
    expect(illustrativeCoordinationVisual.src).not.toContain(".dwg");
    expect(illustrativeCoordinationVisual.src).not.toContain(".ifc");
  });
});
