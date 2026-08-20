export type PublicProjectOutput = {
  id: string;
  type: string;
  title: string;
  caption: string;
  altText: string;
  serviceTags: string[];
  displayMode: "image" | "glb-viewer";
  position: number;
  imageUrl: string | null;
  modelUrl: string | null;
};

export type PublicLibraryProject = {
  slug: string;
  title: string;
  tier: "flagship" | "representative";
  market: string;
  projectType: string;
  services: string[];
  serviceSlugs: string[];
  publicationState: "published";
  featuredRank: number | null;
  imageUrl: string | null;
  modelUrl: string | null;
  outputs: PublicProjectOutput[];
  comparisonPairs: Array<{
    id: string;
    leftOutputId: string;
    rightOutputId: string;
    relationship: string;
  }>;
};

export type PublicProjectLibrary = {
  generatedAt: string;
  projectCount: number;
  flagshipCount: number;
  modelCount: number;
  projects: PublicLibraryProject[];
};

export const publicProjectLibraryPath =
  "/manus-storage/tes-public-project-library_5e6d38f0.json";

export function publicProjectSummary(project: PublicLibraryProject) {
  return `${project.projectType} project context with selected public TES outputs.`;
}

export function findPublicProject(library: PublicProjectLibrary, slug: string) {
  return library.projects.find(project => project.slug === slug);
}
