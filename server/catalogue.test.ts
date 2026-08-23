import { afterEach, describe, expect, it, vi } from "vitest";
import type { PublicProjectLibrary } from "@shared/publicProjectRegistry";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";
import { resetPublicProjectRegistryCache } from "./publicProjectRegistry";

const publicLibrary: PublicProjectLibrary = {
  generatedAt: "2026-08-20T00:00:00.000Z",
  projectCount: 2,
  flagshipCount: 1,
  modelCount: 1,
  projects: [
    {
      slug: "the-place-tukwila-main",
      title: "Tukwila Main Frame",
      tier: "flagship",
      market: "USA",
      projectType: "Structural steel project",
      services: ["3D steel modeling", "steel detailing"],
      serviceSlugs: ["3d-modeling", "structural-steel-detailing"],
      publicationState: "published",
      featuredRank: 1,
      imageUrl: "/manus-storage/tukwila-isometric-steel-frame_2893d1cd.webp",
      modelUrl: "/manus-storage/tukwila-structural-frame_87d59253.glb",
      outputs: [
        {
          id: "tukwila-overview",
          type: "3d-model-output",
          title: "Structural model overview",
          caption: "Selected controlled public model context.",
          altText: "Structural model overview",
          serviceTags: ["3D steel modeling"],
          displayMode: "glb-viewer",
          position: 1,
          imageUrl:
            "/manus-storage/tukwila-isometric-steel-frame_2893d1cd.webp",
          modelUrl: "/manus-storage/tukwila-structural-frame_87d59253.glb",
        },
      ],
      comparisonPairs: [],
    },
    {
      slug: "selected-international-steel-project-10",
      title: "Selected International Steel Project 10",
      tier: "representative",
      market: "International",
      projectType: "Structural steel project",
      services: ["steel detailing"],
      serviceSlugs: ["structural-steel-detailing"],
      publicationState: "published",
      featuredRank: null,
      imageUrl: null,
      modelUrl: null,
      outputs: [],
      comparisonPairs: [],
    },
  ],
};

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: { host: "tes.example" },
      ip: "127.0.0.1",
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

afterEach(() => {
  resetPublicProjectRegistryCache();
  vi.unstubAllGlobals();
});

describe("catalogue public procedures", () => {
  it("returns the managed public registry shape without legacy archive-source paths", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => publicLibrary,
      })
    );
    const caller = appRouter.createCaller(createPublicContext());
    const [services, featuredProjects, projects, projectIndex, tukwila] =
      await Promise.all([
        caller.catalogue.services(),
        caller.catalogue.featuredProjects(),
        caller.catalogue.projects(),
        caller.catalogue.projectIndex(),
        caller.catalogue.projectBySlug({ slug: "the-place-tukwila-main" }),
      ]);

    expect(services).toEqual([
      {
        id: 1,
        slug: "structural-steel-detailing",
        name: "Structural Steel Design",
        summary:
          "Structural steel design support shaped around coordinated system information and agreed technical outputs for the next project decision.",
        position: 1,
      },
      {
        id: 2,
        slug: "3d-modeling",
        name: "3D Steel Modeling & Detailing",
        summary:
          "Model-led steel coordination and detailing to help project teams inspect spatial relationships, structural members, and technical decisions before downstream outputs.",
        position: 2,
      },
      {
        id: 3,
        slug: "shop-drawing-production",
        name: "Steel Detailing & Shop Drawings",
        summary:
          "Steel detailing and drawing outputs organized around clear technical communication, approved revisions, and the information fabrication and site teams need to work from.",
        position: 3,
      },
      {
        id: 4,
        slug: "fabrication-ready-output",
        name: "Fabrication Data & CNC Outputs",
        summary:
          "Fabrication-ready data and approved material information organized to support downstream production planning and CNC-oriented workflows.",
        position: 4,
      },
      {
        id: 5,
        slug: "quantity-takeoff-estimation",
        name: "Quantity Takeoff, BOQ & Material Estimation",
        summary:
          "Quantity takeoff and material-estimation support that organizes drawing and model information into structured quantities and material intelligence for steelwork scopes.",
        position: 5,
      },
      {
        id: 6,
        slug: "ifc-bim-coordination",
        name: "Steel Cost Estimation & Procurement Support",
        summary:
          "Steel cost-estimation and procurement support that brings quantity, material, and scope information into a clear decision-making context.",
        position: 6,
      },
    ]);
    expect(featuredProjects).toEqual([publicLibrary.projects[0]]);
    expect(projects).toEqual(publicLibrary.projects);
    expect(projectIndex).toEqual(publicLibrary.projects);
    expect(tukwila).toEqual(publicLibrary.projects[0]);
    expect(tukwila?.modelUrl).toMatch(/^\/manus-storage\//);
    expect(JSON.stringify(tukwila)).not.toContain("archiveRoot");
    expect(JSON.stringify(tukwila)).not.toContain("sourceArchiveReference");
    expect(JSON.stringify(tukwila)).not.toContain("/home/ubuntu/");
  });
});
