import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import ProjectCard from "@/components/ProjectCard";
import {
  publicProjectDisplayTitle,
  summarizePublicProjectLibrary,
  type PublicLibraryProject,
} from "@/lib/publicProjectLibrary";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const projectIndexSource = readFileSync(
  fileURLToPath(new URL("./ProjectsIndex.tsx", import.meta.url)),
  "utf8"
);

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
  it("renders a unified public project card with its controlled project view and no raw source information", () => {
    const publishedMarkup = renderToStaticMarkup(
      <ProjectCard project={publishedProject} priority />
    );

    expect(publishedMarkup).toContain("/projects/the-place-tukwila");
    expect(publishedMarkup).toContain(
      "/manus-storage/tukwila-isometric-steel-frame_2893d1cd.webp"
    );
    expect(publishedMarkup).toContain("FEATURED DOSSIER");
    expect(publishedMarkup).toContain("PROJECT TYPE / CANOPY / SECONDARY STEEL");
    expect(publishedMarkup).toContain("0 PUBLIC OUTPUTS");
    expect(publishedMarkup).toContain("Open dossier");
    expect(publishedMarkup).toContain("Steel detailing · Shop drawings");
    expect(publishedMarkup).not.toContain("archiveRoot");
    expect(publishedMarkup).not.toContain(".dwg");
    expect(publishedMarkup).not.toContain(".ifc");
  });

  it("labels records without released imagery as controlled public-safe dossier states", () => {
    const fallbackMarkup = renderToStaticMarkup(
      <ProjectCard
        project={{ ...publishedProject, imageUrl: null, tier: "representative" }}
      />
    );

    expect(fallbackMarkup).toContain("PUBLIC-SAFE STATE");
    expect(fallbackMarkup).toContain("SERVICE-LINKED DOSSIER");
    expect(fallbackMarkup).toContain("public-safe preview has not been released");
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

  it("uses an approved neutral descriptor when the registry carries a generic project label", () => {
    expect(
      publicProjectDisplayTitle({
        ...publishedProject,
        title: "Selected Steel Project 10",
        market: "Australia",
        projectType: "Commercial steelwork",
      })
    ).toBe("Selected Commercial steelwork project — Australia");
  });

  it("keeps project filters touch-safe and announces narrowed results", () => {
    expect(projectIndexSource).toContain('role="search"');
    expect(projectIndexSource).toContain('aria-controls="project-library-results"');
    expect(projectIndexSource).toContain('role="status"');
    expect(projectIndexSource).toContain('aria-live="polite"');
    expect(projectIndexSource).toContain("min-h-11");
    expect(projectIndexSource).toContain("hasGenericProjectTitle");
    expect(projectIndexSource).toContain("Number(hasGenericProjectTitle(left))");
  });
});
