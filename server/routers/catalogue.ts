import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { listPublishedServices } from "../catalogue";
import { publicProcedure, router } from "../_core/trpc";
import {
  findPublicRegistryProject,
  listPublicRegistryFlagships,
  listPublicRegistryProjects,
  loadPublicProjectRegistry,
  originFromRequest,
} from "../publicProjectRegistry";

async function registryForRequest(request: {
  protocol?: string;
  headers: Record<string, string | string[] | undefined>;
}) {
  const library = await loadPublicProjectRegistry(
    originFromRequest(request) ?? undefined
  );
  if (library) return library;
  throw new TRPCError({
    code: "SERVICE_UNAVAILABLE",
    message: "The public TES project library is temporarily unavailable.",
  });
}

export const catalogueRouter = router({
  services: publicProcedure.query(() => listPublishedServices()),
  featuredProjects: publicProcedure.query(async ({ ctx }) =>
    listPublicRegistryFlagships(await registryForRequest(ctx.req))
  ),
  projects: publicProcedure.query(async ({ ctx }) =>
    listPublicRegistryProjects(await registryForRequest(ctx.req))
  ),
  projectIndex: publicProcedure.query(async ({ ctx }) =>
    listPublicRegistryProjects(await registryForRequest(ctx.req))
  ),
  projectBySlug: publicProcedure
    .input(z.object({ slug: z.string().trim().min(1).max(160) }))
    .query(async ({ ctx, input }) =>
      findPublicRegistryProject(await registryForRequest(ctx.req), input.slug)
    ),
});
