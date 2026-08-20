import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { EvidenceCard, type FeaturedEvidenceProject } from "@/components/EvidencePrimitives";
import { SelectedProjectCard } from "./ProjectsIndex";

const publishedProject: FeaturedEvidenceProject = {
  slug: "the-place-tukwila",
  title: "The Place Tukwila",
  market: "USA",
  projectType: "Canopy / secondary steel",
  evidenceSummary: "Reviewed public evidence.",
  webReadinessScore: 100,
  featuredRank: 1,
  hero: {
    storageUrl: "/manus-storage/tukwila-isometric-steel-frame_2893d1cd.webp",
    altText: "Steel frame drawing",
    caption: "Reviewed drawing",
    width: 2208,
    height: 1600,
  },
};

describe("project index presentation states", () => {
  it("renders published evidence as a case-study card while selected-only work has no CTA or derivative URL", () => {
    const publishedMarkup = renderToStaticMarkup(<EvidenceCard project={publishedProject} projectHref="/projects/the-place-tukwila" />);
    const selectedMarkup = renderToStaticMarkup(<SelectedProjectCard project={{ slug: "brayse-project-library", title: "BRAYSE Project Library", projectType: "Education / institutional" }} />);

    expect(publishedMarkup).toContain('/projects/the-place-tukwila');
    expect(publishedMarkup).toContain('/manus-storage/tukwila-isometric-steel-frame_2893d1cd.webp');
    expect(selectedMarkup).toContain('SELECTED FOR PUBLIC REVIEW');
    expect(selectedMarkup).toContain('NO PUBLIC DERIVATIVE YET');
    expect(selectedMarkup).not.toMatch(/<a(?:\s|>)/);
    expect(selectedMarkup).not.toContain('/manus-storage/');
    expect(selectedMarkup).not.toContain('/projects/');
  });
});
