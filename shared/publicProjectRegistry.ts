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
  story?: Partial<
    Record<
      "challenge" | "solution" | "process" | "deliverables" | "result",
      string
    >
  >;
  sequenceMode?: "static-output-sequence" | "verified-staged-4d";
};

export type PublicProjectLibrary = {
  generatedAt: string;
  projectCount: number;
  flagshipCount: number;
  modelCount: number;
  projects: PublicLibraryProject[];
};

export const publicProjectLibraryPath =
  "/manus-storage/tes-public-project-library-current_7f5bbc38.json";

export function publicProjectSummary(project: PublicLibraryProject) {
  return `${project.projectType} project context with selected public TES outputs.`;
}

export function findPublicProject(library: PublicProjectLibrary, slug: string) {
  return library.projects.find(project => project.slug === slug);
}
