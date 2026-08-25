import { describe, expect, it } from "vitest";
import { capabilityVisuals } from "./capabilityVisuals";

const expectedServiceSlugs = [
  "structural-steel-detailing",
  "3d-modeling",
  "shop-drawing-production",
  "fabrication-ready-output",
  "quantity-takeoff-estimation",
  "ifc-bim-coordination",
  "connection-detailing",
  "general-arrangement-erection-drawings",
  "fabrication-drawings",
  "as-built-drawings",
  "bom-material-lists",
  "full-trade-takeoffs",
] as const;

describe("TES service capability visuals", () => {
  it("provides one distinct visual and descriptive alt text for every public service", () => {
    const visuals = expectedServiceSlugs.map(slug => capabilityVisuals[slug]);
    const imageUrls = visuals.map(visual => visual.imageUrl);

    expect(visuals).toHaveLength(12);
    expect(new Set(imageUrls).size).toBe(12);
    visuals.forEach(visual => {
      expect(visual.title.length).toBeGreaterThan(10);
      expect(visual.description.length).toBeGreaterThan(40);
      expect(visual.alt.length).toBeGreaterThan(40);
      expect(visual.alt).not.toContain("Original TES");
    });
  });
});
