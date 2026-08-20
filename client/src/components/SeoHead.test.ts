import { describe, expect, it } from "vitest";
import { metadataForPath } from "./SeoHead";

describe("TES route metadata", () => {
  it("returns indexable canonical metadata for known public routes and noindexes unknown routes", () => {
    const known = metadataForPath("/projects/the-place-tukwila-main");
    const unknown = metadataForPath("/projects/not-a-published-project");

    expect(known.canonicalPath).toBe("/projects/the-place-tukwila-main");
    expect(known.title).toContain("Tukwila Main Frame");
    expect(known.robots).toBeUndefined();
    expect(unknown.canonicalPath).toBe("/projects/not-a-published-project");
    expect(unknown.robots).toBe("noindex,follow");
  });
});
