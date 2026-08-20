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

export const publicProjectLibraryUrl =
  "/manus-storage/tes-public-project-library_5e6d38f0.json";

let cachedLibrary: Promise<PublicProjectLibrary> | null = null;

export function loadPublicProjectLibrary() {
  if (!cachedLibrary) {
    cachedLibrary = fetch(publicProjectLibraryUrl, {
      credentials: "same-origin",
    }).then(async response => {
      if (!response.ok)
        throw new Error("The public TES project library is unavailable.");
      return (await response.json()) as PublicProjectLibrary;
    });
  }
  return cachedLibrary;
}

export function projectOutputLabel(type: string) {
  const labels: Record<string, string> = {
    "project-result-preview": "Selected project output",
    "3d-model-output": "Interactive model",
  };
  return labels[type] || "Project output";
}
