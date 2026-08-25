import { and, asc, eq } from "drizzle-orm";
import {
  evidenceAssets,
  modelAssets,
  projectEvidence,
  projectServices,
  projects,
  services,
} from "../drizzle/schema";
import { publicServiceCatalog } from "@shared/publicServiceCatalog";
import { getDb } from "./db";

const published = "published" as const;

export async function listPublishedServices() {
  const db = await getDb();
  if (!db) return [...publicServiceCatalog];

  return db
    .select({
      id: services.id,
      slug: services.slug,
      name: services.name,
      summary: services.summary,
      position: services.position,
    })
    .from(services)
    .where(eq(services.publicationStatus, published))
    .orderBy(asc(services.position));
}

export async function listPublishedProjectLinksByServiceSlug(
  serviceSlug: string
) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select({
      slug: projects.slug,
      title: projects.title,
      projectType: projects.projectType,
    })
    .from(projectServices)
    .innerJoin(projects, eq(projects.id, projectServices.projectId))
    .innerJoin(services, eq(services.id, projectServices.serviceId))
    .where(
      and(
        eq(services.slug, serviceSlug),
        eq(services.publicationStatus, published),
        eq(projects.publicationStatus, published)
      )
    )
    .orderBy(asc(projectServices.position), asc(projects.title));
}

export async function listFeaturedProjects() {
  const db = await getDb();
  if (!db) return [];

  return db
    .select({
      id: projects.id,
      slug: projects.slug,
      title: projects.title,
      market: projects.market,
      projectType: projects.projectType,
      evidenceSummary: projects.evidenceSummary,
      webReadinessScore: projects.webReadinessScore,
      featuredRank: projects.featuredRank,
      hero: {
        storageUrl: evidenceAssets.storageUrl,
        altText: evidenceAssets.altText,
        caption: evidenceAssets.caption,
        width: evidenceAssets.width,
        height: evidenceAssets.height,
      },
    })
    .from(projects)
    .leftJoin(
      projectEvidence,
      and(
        eq(projectEvidence.projectId, projects.id),
        eq(projectEvidence.evidenceRole, "hero")
      )
    )
    .leftJoin(
      evidenceAssets,
      and(
        eq(evidenceAssets.id, projectEvidence.evidenceAssetId),
        eq(evidenceAssets.publicationStatus, published)
      )
    )
    .where(
      and(
        eq(projects.publicationStatus, published),
        eq(projects.isFeatured, true)
      )
    )
    .orderBy(asc(projects.featuredRank));
}

export async function listPublishedProjects() {
  const db = await getDb();
  if (!db) return [];

  return db
    .select({
      id: projects.id,
      slug: projects.slug,
      title: projects.title,
      market: projects.market,
      projectType: projects.projectType,
      evidenceSummary: projects.evidenceSummary,
      webReadinessScore: projects.webReadinessScore,
      featuredRank: projects.featuredRank,
      hero: {
        storageUrl: evidenceAssets.storageUrl,
        altText: evidenceAssets.altText,
        caption: evidenceAssets.caption,
        width: evidenceAssets.width,
        height: evidenceAssets.height,
      },
    })
    .from(projects)
    .leftJoin(
      projectEvidence,
      and(
        eq(projectEvidence.projectId, projects.id),
        eq(projectEvidence.evidenceRole, "hero")
      )
    )
    .leftJoin(
      evidenceAssets,
      and(
        eq(evidenceAssets.id, projectEvidence.evidenceAssetId),
        eq(evidenceAssets.publicationStatus, published)
      )
    )
    .where(eq(projects.publicationStatus, published))
    .orderBy(asc(projects.featuredRank), asc(projects.title));
}

export async function listProjectIndex() {
  const db = await getDb();
  if (!db) return [];

  const [publishedProjects, selectedProjects] = await Promise.all([
    listPublishedProjects(),
    db
      .select({
        id: projects.id,
        slug: projects.slug,
        title: projects.title,
        market: projects.market,
        projectType: projects.projectType,
        evidenceSummary: projects.evidenceSummary,
        webReadinessScore: projects.webReadinessScore,
        featuredRank: projects.featuredRank,
      })
      .from(projects)
      .where(eq(projects.publicationStatus, "selected"))
      .orderBy(asc(projects.featuredRank), asc(projects.title)),
  ]);

  return [
    ...publishedProjects.map(project => ({
      ...project,
      publicationState: "published" as const,
    })),
    ...selectedProjects.map(project => ({
      ...project,
      hero: null,
      publicationState: "selected" as const,
    })),
  ];
}

export async function getPublishedProjectBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;

  const rows = await db
    .select({
      id: projects.id,
      slug: projects.slug,
      title: projects.title,
      market: projects.market,
      projectType: projects.projectType,
      evidenceSummary: projects.evidenceSummary,
      webReadinessScore: projects.webReadinessScore,
      featuredRank: projects.featuredRank,
      evidenceRole: projectEvidence.evidenceRole,
      evidencePosition: projectEvidence.position,
      evidence: {
        id: evidenceAssets.id,
        storageUrl: evidenceAssets.storageUrl,
        altText: evidenceAssets.altText,
        caption: evidenceAssets.caption,
        width: evidenceAssets.width,
        height: evidenceAssets.height,
        intendedPageUse: evidenceAssets.intendedPageUse,
      },
      model: {
        storageUrl: modelAssets.storageUrl,
        componentCount: modelAssets.componentCount,
        performanceBudgetKb: modelAssets.performanceBudgetKb,
        fallbackReady: modelAssets.fallbackReady,
      },
    })
    .from(projects)
    .leftJoin(projectEvidence, eq(projectEvidence.projectId, projects.id))
    .leftJoin(
      evidenceAssets,
      and(
        eq(evidenceAssets.id, projectEvidence.evidenceAssetId),
        eq(evidenceAssets.publicationStatus, published)
      )
    )
    .leftJoin(
      modelAssets,
      and(
        eq(modelAssets.projectId, projects.id),
        eq(modelAssets.publicationStatus, published)
      )
    )
    .where(
      and(eq(projects.slug, slug), eq(projects.publicationStatus, published))
    )
    .orderBy(asc(projectEvidence.position));

  const first = rows[0];
  if (!first) return undefined;

  return {
    id: first.id,
    slug: first.slug,
    title: first.title,
    market: first.market,
    projectType: first.projectType,
    evidenceSummary: first.evidenceSummary,
    webReadinessScore: first.webReadinessScore,
    featuredRank: first.featuredRank,
    model: first.model?.storageUrl
      ? {
          storageUrl: first.model.storageUrl,
          componentCount: first.model.componentCount,
          performanceBudgetKb: first.model.performanceBudgetKb,
          fallbackReady: first.model.fallbackReady,
        }
      : null,
    evidence: rows.flatMap(row => {
      const evidence = row.evidence;
      return evidence?.id
        ? [
            {
              ...evidence,
              role: row.evidenceRole,
              position: row.evidencePosition,
            },
          ]
        : [];
    }),
  };
}
