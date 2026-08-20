import { describe, expect, it } from "vitest";
import {
  selectDrawingFabricationPair,
  type PublicProjectEvidence,
} from "./projectEvidence";

const evidence = [
  {
    id: 1,
    role: "hero",
    position: 1,
    storageUrl: "/manus-storage/frame.webp",
    altText: "Frame",
    caption: "Frame",
    width: 100,
    height: 100,
    intendedPageUse: "Hero",
  },
  {
    id: 2,
    role: "gallery",
    position: 2,
    storageUrl: "/manus-storage/layout.webp",
    altText: "Layout",
    caption: "Layout",
    width: 100,
    height: 100,
    intendedPageUse: "Gallery",
  },
  {
    id: 3,
    role: "process",
    position: 4,
    storageUrl: "/manus-storage/fabrication.webp",
    altText: "Fabrication",
    caption: "Fabrication",
    width: 100,
    height: 100,
    intendedPageUse: "Process",
  },
] satisfies PublicProjectEvidence[];

describe("selectDrawingFabricationPair", () => {
  it("selects structural context and published fabrication evidence by role, not gallery order", () => {
    const pair = selectDrawingFabricationPair(evidence);
    expect(pair.map(asset => asset.role)).toEqual(["hero", "process"]);
    expect(pair[1]?.storageUrl).toBe("/manus-storage/fabrication.webp");
  });
});
