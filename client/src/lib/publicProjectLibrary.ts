import {
  publicProjectLibraryPath,
  type PublicProjectLibrary,
} from "@shared/publicProjectRegistry";

export {
  findPublicProject,
  publicProjectLibraryPath,
  publicProjectSummary,
  type PublicLibraryProject,
  type PublicProjectLibrary,
  type PublicProjectOutput,
} from "@shared/publicProjectRegistry";

export const publicProjectLibraryUrl = publicProjectLibraryPath;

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

export function summarizePublicProjectLibrary(
  projects: PublicProjectLibrary["projects"]
) {
  return {
    markets: Array.from(
      new Set(projects.map(project => project.market))
    ).sort(),
    modelReadyCount: projects.filter(project => Boolean(project.modelUrl))
      .length,
    projectTypes: Array.from(
      new Set(projects.map(project => project.projectType))
    ).sort(),
    projectCount: projects.length,
  };
}

export function projectOutputLabel(type: string) {
  const labels: Record<string, string> = {
    "project-result-preview": "Selected project output",
    "3d-model-output": "Interactive model",
  };
  return labels[type] || "Project output";
}
