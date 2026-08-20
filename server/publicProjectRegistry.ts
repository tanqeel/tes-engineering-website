import {
  findPublicProject,
  publicProjectLibraryPath,
  type PublicLibraryProject,
  type PublicProjectLibrary,
} from "@shared/publicProjectRegistry";

type RequestOriginInput = {
  protocol?: string;
  headers: Record<string, string | string[] | undefined>;
};

let cachedRegistry: {
  origin: string;
  expiresAt: number;
  library: PublicProjectLibrary;
} | null = null;

function firstHeaderValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export function originFromRequest(request: RequestOriginInput) {
  const host =
    firstHeaderValue(request.headers["x-forwarded-host"])
      ?.split(",")[0]
      .trim() || firstHeaderValue(request.headers.host);
  if (!host) return null;
  const protocol =
    firstHeaderValue(request.headers["x-forwarded-proto"])
      ?.split(",")[0]
      .trim() ||
    request.protocol ||
    "https";
  return `${protocol}://${host}`;
}

export async function loadPublicProjectRegistry(origin?: string) {
  if (!origin) return null;
  if (
    cachedRegistry?.origin === origin &&
    cachedRegistry.expiresAt > Date.now()
  )
    return cachedRegistry.library;
  try {
    const response = await fetch(new URL(publicProjectLibraryPath, origin));
    if (!response.ok) return null;
    const library = (await response.json()) as PublicProjectLibrary;
    if (!Array.isArray(library.projects)) return null;
    cachedRegistry = {
      origin,
      expiresAt: Date.now() + 5 * 60_000,
      library,
    };
    return library;
  } catch {
    return null;
  }
}

export function listPublicRegistryProjects(library: PublicProjectLibrary) {
  return library.projects;
}

export function listPublicRegistryFlagships(library: PublicProjectLibrary) {
  return library.projects
    .filter(project => project.tier === "flagship")
    .sort(
      (left, right) =>
        (left.featuredRank ?? Number.MAX_SAFE_INTEGER) -
        (right.featuredRank ?? Number.MAX_SAFE_INTEGER)
    );
}

export function findPublicRegistryProject(
  library: PublicProjectLibrary,
  slug: string
): PublicLibraryProject | undefined {
  return findPublicProject(library, slug);
}

export function resetPublicProjectRegistryCache() {
  cachedRegistry = null;
}
