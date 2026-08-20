import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  EvidenceCard,
  EvidenceHero,
  type FeaturedEvidenceProject,
} from "./EvidencePrimitives";

const featuredProjects: FeaturedEvidenceProject[] = [
  {
    slug: "the-place-tukwila",
    title: "The Place Tukwila",
    market: "USA",
    projectType: "Canopy / secondary steel",
    evidenceSummary: "Reviewed drawing evidence.",
    webReadinessScore: 100,
    featuredRank: 1,
    hero: {
      storageUrl: "/manus-storage/tukwila-isometric-steel-frame_2893d1cd.webp",
      altText: "Isometric structural frame drawing",
      caption: "Reviewed isometric drawing",
      width: 2208,
      height: 1600,
    },
  },
  {
    slug: "fairleigh-street-windsor",
    title: "11 Fairleigh Street Windsor QLD",
    market: "Australia",
    projectType: "Steel / structural engineering project",
    evidenceSummary: "Reviewed drawing evidence.",
    webReadinessScore: 83,
    featuredRank: 2,
    hero: {
      storageUrl: "/manus-storage/fairleigh-isometric-frame_f3350106.webp",
      altText: "Isometric multi-bay steel frame drawing",
      caption: "Reviewed isometric drawing",
      width: 2400,
      height: 1502,
    },
  },
  {
    slug: "paul-mezzanine",
    title: "Paul Mezzanine",
    market: "Australia",
    projectType: "Mezzanine / access structure",
    evidenceSummary: "Reviewed drawing evidence.",
    webReadinessScore: 75,
    featuredRank: 3,
    hero: {
      storageUrl: "/manus-storage/paul-mezzanine-isometric_fdb46e74.webp",
      altText: "Isometric mezzanine structure drawing",
      caption: "Reviewed isometric drawing",
      width: 2400,
      height: 1591,
    },
  },
];

describe("Evidence primitives", () => {
  it("renders each seeded featured project with a managed derivative and no archive-source path", () => {
    for (const project of featuredProjects) {
      const markup = renderToStaticMarkup(<EvidenceCard project={project} />);
      expect(markup).toContain(project.title);
      expect(markup).toContain(project.hero?.storageUrl || "");
      expect(markup).not.toContain("/home/ubuntu/client-archive");
    }
  });

  it("renders a clear loading state before project evidence is available", () => {
    const markup = renderToStaticMarkup(<EvidenceHero loading />);
    expect(markup).toContain("Loading project evidence");
  });

  it("renders a clear no-evidence state without a broken image", () => {
    const markup = renderToStaticMarkup(
      <EvidenceCard project={{ ...featuredProjects[0], hero: null }} />
    );
    expect(markup).toContain("No public derivative connected");
    expect(markup).not.toContain("<img");
  });
});
