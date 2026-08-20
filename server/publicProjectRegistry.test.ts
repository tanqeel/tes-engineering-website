import { afterEach, describe, expect, it, vi } from "vitest";
import type { PublicProjectLibrary } from "@shared/publicProjectRegistry";
import {
  findPublicRegistryProject,
  listPublicRegistryFlagships,
  listPublicRegistryProjects,
  loadPublicProjectRegistry,
  originFromRequest,
  resetPublicProjectRegistryCache,
} from "./publicProjectRegistry";

const library: PublicProjectLibrary = {
  generatedAt: "2026-08-20T00:00:00.000Z",
  projectCount: 2,
  flagshipCount: 2,
  modelCount: 0,
  projects: [
    {
      slug: "later-frame",
      title: "Later Frame",
      tier: "flagship",
      market: "USA",
      projectType: "Structural steel project",
      services: [],
      serviceSlugs: [],
      publicationState: "published",
      featuredRank: 2,
      imageUrl: null,
      modelUrl: null,
      outputs: [],
      comparisonPairs: [],
    },
    {
      slug: "first-frame",
      title: "First Frame",
      tier: "flagship",
      market: "Australia",
      projectType: "Structural steel project",
      services: [],
      serviceSlugs: [],
      publicationState: "published",
      featuredRank: 1,
      imageUrl: null,
      modelUrl: null,
      outputs: [],
      comparisonPairs: [],
    },
  ],
};

afterEach(() => {
  resetPublicProjectRegistryCache();
  vi.unstubAllGlobals();
});

describe("server public project registry", () => {
  it("loads the managed registry once and derives all public project selectors from its contract", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => library,
    });
    vi.stubGlobal("fetch", fetchMock);

    const loaded = await loadPublicProjectRegistry("https://tes.example");
    expect(loaded).toEqual(library);
    expect(await loadPublicProjectRegistry("https://tes.example")).toEqual(
      library
    );
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(listPublicRegistryProjects(library)).toEqual(library.projects);
    expect(
      listPublicRegistryFlagships(library).map(project => project.slug)
    ).toEqual(["first-frame", "later-frame"]);
    expect(findPublicRegistryProject(library, "first-frame")?.title).toBe(
      "First Frame"
    );
  });

  it("uses trusted forwarded request origin information for the server registry request", () => {
    expect(
      originFromRequest({
        protocol: "http",
        headers: {
          host: "internal.invalid",
          "x-forwarded-host": "tes.example",
          "x-forwarded-proto": "https",
        },
      })
    ).toBe("https://tes.example");
  });
});
