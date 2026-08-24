import { describe, expect, it } from "vitest";
import { dynamicProjectMeta, metadataForPath } from "./SeoHead";

describe("TES route metadata", () => {
  it("returns indexable canonical metadata for known public routes and noindexes unknown routes", () => {
    const known = dynamicProjectMeta({
      slug: "the-place-tukwila-main",
      title: "Tukwila Main Frame",
      tier: "flagship",
      market: "USA",
      projectType: "Structural steel project",
      services: [],
      serviceSlugs: [],
      publicationState: "published",
      featuredRank: 1,
      imageUrl: null,
      modelUrl: null,
      outputs: [],
      comparisonPairs: [],
    });
    const unknown = metadataForPath("/projects/not-a-published-project");

    expect(known.canonicalPath).toBe("/projects/the-place-tukwila-main");
    expect(known.title).toContain("Tukwila Main Frame");
    expect(known.robots).toBeUndefined();
    expect(unknown.canonicalPath).toBe("/projects/not-a-published-project");
    expect(unknown.robots).toBe("noindex,follow");
  });

  it("uses indexable route-specific metadata for the public services index", () => {
    const meta = metadataForPath("/services");

    expect(meta.title).toBe("Services | TES Engineering");
    expect(meta.robots).toBeUndefined();
  });
});
