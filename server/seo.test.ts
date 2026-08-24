import { describe, expect, it } from "vitest";
import { buildRobots, buildSitemap } from "./seo";

describe("TES crawler files", () => {
  it("includes only supplied public routes and blocks private application boundaries", () => {
    const origin = "https://tes.example";
    const sitemap = buildSitemap(
      origin,
      [{ slug: "3d-modeling" }],
      [{ slug: "the-place-tukwila" }]
    );
    const robots = buildRobots(origin);

    expect(sitemap).toContain("https://tes.example/services/3d-modeling");
    expect(sitemap).toContain("https://tes.example/projects/the-place-tukwila");
    expect(sitemap).toContain("https://tes.example/services");
    expect(sitemap).toContain("https://tes.example/process");
    expect(sitemap).toContain("https://tes.example/accessibility");
    expect(sitemap).not.toContain("brayse-project-library");
    expect(robots).toContain("Disallow: /api/");
    expect(robots).toContain("Disallow: /manus-storage/");
    expect(robots).toContain("Sitemap: https://tes.example/sitemap.xml");
  });
});
