import { describe, expect, it } from "vitest";
import {
  findPublicProject,
  publicProjectLibraryPath,
  publicProjectSummary,
  type PublicProjectLibrary,
} from "./publicProjectRegistry";

const library: PublicProjectLibrary = {
  generatedAt: "2026-08-20T00:00:00.000Z",
  projectCount: 1,
  flagshipCount: 1,
  modelCount: 0,
  projects: [
    {
      slug: "test-frame",
      title: "Test Frame",
      tier: "flagship",
      market: "Australia",
      projectType: "Structural steel project",
      services: ["Steel detailing"],
      serviceSlugs: ["structural-steel-detailing"],
      publicationState: "published",
      featuredRank: 1,
      imageUrl: null,
      modelUrl: null,
      outputs: [],
      comparisonPairs: [],
      story: {
        process: "Approved public process context.",
        deliverables: "Approved public deliverable context.",
      },
    },
  ],
};

describe("public project registry contract", () => {
  it("uses one managed public registry path and consistent project summaries", () => {
    const project = findPublicProject(library, "test-frame");
    expect(publicProjectLibraryPath).toBe(
      "/manus-storage/tes-public-project-library-current_7f5bbc38.json"
    );
    expect(project).toBe(library.projects[0]);
    expect(publicProjectSummary(library.projects[0])).toBe(
      "Structural steel project project context with selected public TES outputs."
    );
  });
});
