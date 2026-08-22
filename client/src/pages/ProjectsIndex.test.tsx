import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import ProjectCard from "@/components/ProjectCard";
import {
  summarizePublicProjectLibrary,
  type PublicLibraryProject,
} from "@/lib/publicProjectLibrary";

const publishedProject: PublicLibraryProject = {
  slug: "the-place-tukwila",
  title: "The Place Tukwila",
  market: "USA",
  projectType: "Canopy / secondary steel",
  tier: "flagship",
  services: ["Steel detailing", "Shop drawings"],
  serviceSlugs: ["structural-steel-detailing", "shop-drawing-production"],
  publicationState: "published",
  featuredRank: 1,
  imageUrl: "/manus-storage/tukwila-isometric-steel-frame_2893d1cd.webp",
  modelUrl: null,
  outputs: [],
  comparisonPairs: [],
};

describe("project index presentation states", () => {
  it("renders a unified public project card with original capability art and no raw source information", () => {
    const publishedMarkup = renderToStaticMarkup(
      <ProjectCard project={publishedProject} priority />
    );

    expect(publishedMarkup).toContain("/projects/the-place-tukwila");
    expect(publishedMarkup).toContain(
      "/manus-storage/tes-service-structural-design_dce4ee17.jpg"
    );
    expect(publishedMarkup).not.toContain(
      "/manus-storage/tukwila-isometric-steel-frame_2893d1cd.webp"
    );
    expect(publishedMarkup).toContain("Steel detailing · Shop drawings");
    expect(publishedMarkup).not.toContain("archiveRoot");
    expect(publishedMarkup).not.toContain(".dwg");
    expect(publishedMarkup).not.toContain(".ifc");
  });

  it("summarizes only approved public fields for archive-wide discovery cues", () => {
    const summary = summarizePublicProjectLibrary([
      publishedProject,
      {
        ...publishedProject,
        slug: "second",
        market: "Australia",
        projectType: "Mezzanine",
      },
    ]);

    expect(summary).toEqual({
      modelReadyCount: 0,
      projectCount: 2,
      projectTypes: ["Canopy / secondary steel", "Mezzanine"],
    });
  });
});
