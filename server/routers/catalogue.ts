import { z } from "zod";
import {
  getPublishedProjectBySlug,
  listFeaturedProjects,
  listProjectIndex,
  listPublishedProjects,
  listPublishedServices,
} from "../catalogue";
import { publicProcedure, router } from "../_core/trpc";

export const catalogueRouter = router({
  services: publicProcedure.query(() => listPublishedServices()),
  featuredProjects: publicProcedure.query(() => listFeaturedProjects()),
  projects: publicProcedure.query(() => listPublishedProjects()),
  projectIndex: publicProcedure.query(() => listProjectIndex()),
  projectBySlug: publicProcedure
    .input(z.object({ slug: z.string().trim().min(1).max(160) }))
    .query(({ input }) => getPublishedProjectBySlug(input.slug)),
});
