import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      headers: {},
      ip: "127.0.0.1",
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("catalogue public procedures", () => {
  it("returns seeded published service and project data without archive-source paths", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    const [
      services,
      featuredProjects,
      publishedProjects,
      projectIndex,
      tukwila,
    ] = await Promise.all([
      caller.catalogue.services(),
      caller.catalogue.featuredProjects(),
      caller.catalogue.projects(),
      caller.catalogue.projectIndex(),
      caller.catalogue.projectBySlug({ slug: "the-place-tukwila" }),
    ]);

    expect(services).toHaveLength(6);
    expect(featuredProjects.map(project => project.slug)).toEqual([
      "the-place-tukwila",
      "fairleigh-street-windsor",
      "paul-mezzanine",
      "st-andrews-church-ecc",
      "brayse-cerro-coso-community-college",
    ]);
    expect(publishedProjects.map(project => project.slug)).toEqual(
      featuredProjects.map(project => project.slug)
    );
    expect(
      publishedProjects.every(project =>
        project.hero?.storageUrl?.startsWith("/manus-storage/")
      )
    ).toBe(true);
    const selectedProjects = projectIndex.filter(
      project => project.publicationState === "selected"
    );
    const selectedProject = selectedProjects.find(
      project => project.slug === "brayse-project-library"
    );
    expect(selectedProjects).toHaveLength(51);
    expect(selectedProjects.every(project => project.hero === null)).toBe(true);
    expect(selectedProject?.slug).toBe("brayse-project-library");
    expect(selectedProject?.hero).toBeNull();
    expect(JSON.stringify(selectedProject)).not.toContain("storageUrl");
    expect(tukwila?.evidence).toHaveLength(4);
    expect(tukwila?.evidence[0]?.storageUrl).toMatch(/^\/manus-storage\//);
    expect(tukwila?.model?.storageUrl).toBe(
      "/manus-storage/tukwila-structural-frame_87d59253.glb"
    );
    expect(tukwila?.model?.fallbackReady).toBe(true);
    expect(tukwila).not.toHaveProperty("archiveRoot");
    expect(JSON.stringify(tukwila)).not.toContain("AQEEL_ARIF");
    expect(JSON.stringify(tukwila)).not.toContain(
      "/home/ubuntu/client-archive"
    );
    expect(JSON.stringify(tukwila)).not.toContain("sourceArchiveReference");
  });
});
