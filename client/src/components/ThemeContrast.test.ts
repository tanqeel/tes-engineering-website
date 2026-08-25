import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

function readSource(relativePath: string) {
  return readFileSync(
    fileURLToPath(new URL(relativePath, import.meta.url)),
    "utf8"
  );
}

const stylesheet = readSource("../index.css");
const home = readSource("../pages/Home.tsx");
const workflowRail = readSource("./WorkflowRail.tsx");
const workflowVisual = readSource("./WorkflowVisualSequence.tsx");
const illustrativeSequence = readSource("./IllustrativeStructuralSequence.tsx");
const projectSequence = readSource("./ProjectSequence.tsx");
const evidencePrimitives = readSource("./EvidencePrimitives.tsx");
const serviceCapabilityVisual = readSource("./ServiceCapabilityVisual.tsx");
const videoModule = readSource("./VideoModule.tsx");
const outputComparator = readSource("./OutputComparator.tsx");

describe("TES cool-grey soft UI theme system", () => {
  it("keeps the shared cool-grey material and readable foreground tokens available across themes", () => {
    expect(stylesheet).toContain("--tes-soft-base: #e0e5ec");
    expect(stylesheet).toContain("--tes-soft-text: #3d4852");
    expect(stylesheet).toContain("--tes-soft-accent: #6c63ff");
    expect(stylesheet).toContain("--tes-soft-success: #38b2ac");
    expect(stylesheet).toContain("--tes-soft-inset-deep");
    expect(stylesheet).toContain(".tes-inverse-surface");
    expect(stylesheet).toContain(".tes-inverse-copy .tes-display:hover");
    expect(stylesheet).toContain(".tes-service-card:is(:hover, :focus-visible)");
    expect(stylesheet).toContain(".tes-service-card__title");
  });

  it("keeps the existing hero, media, and service structures while applying the shared soft UI system", () => {
    expect(home).toContain("tes-inverse-copy max-w-4xl");
    expect(home).toContain("text-[var(--tes-on-inverse)]");
    expect(home).toContain("text-[var(--tes-muted-on-inverse)]");
    expect(home).toContain("tes-service-card__number");
    expect(home).toContain("tes-service-card__title");
    expect(home).toContain("tes-service-card__body");
    expect(home).not.toContain("--tes-mist");
  });

  it("keeps every audited process and media treatment on shared semantic tokens", () => {
    const auditedSources = [
      workflowRail,
      workflowVisual,
      illustrativeSequence,
      projectSequence,
      evidencePrimitives,
      serviceCapabilityVisual,
      videoModule,
      outputComparator,
    ];

    auditedSources.forEach(source => {
      expect(source).toContain("var(--tes-on-inverse)");
    });

    expect(workflowRail).not.toContain("bg-[oklch(0.26_0.045_228)]");
    expect(workflowRail).not.toContain("hover:bg-[oklch(0.245_0.032_235)]");
    expect(illustrativeSequence).not.toContain("bg-[oklch(0.26_0.045_228)]");
    expect(projectSequence).not.toContain("bg-[oklch(0.26_0.045_228)]");
  });
});
