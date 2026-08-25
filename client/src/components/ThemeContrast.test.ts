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
const servicesIndex = readSource("../pages/ServicesIndex.tsx");
const serviceCard = readSource("./ServiceVisualCard.tsx");
const serviceIndexCard = readSource("./ServiceIndexVisualCard.tsx");
const workflowRail = readSource("./WorkflowRail.tsx");
const workflowVisual = readSource("./WorkflowVisualSequence.tsx");
const illustrativeSequence = readSource("./IllustrativeStructuralSequence.tsx");
const projectSequence = readSource("./ProjectSequence.tsx");
const evidencePrimitives = readSource("./EvidencePrimitives.tsx");
const serviceCapabilityVisual = readSource("./ServiceCapabilityVisual.tsx");
const videoModule = readSource("./VideoModule.tsx");
const outputComparator = readSource("./OutputComparator.tsx");

describe("TES cross-theme contrast system", () => {
  it("keeps inverse foreground tokens stable when Light Mode flips normal surface foregrounds", () => {
    expect(stylesheet).toContain("--tes-on-inverse: oklch(0.975 0.008 88)");
    expect(stylesheet).toContain("--tes-muted-on-inverse: oklch(0.82 0.05 210)");
    expect(stylesheet).toContain("--tes-accent-on-inverse: oklch(0.74 0.105 205)");
    expect(stylesheet).toContain(".tes-inverse-surface");
    expect(stylesheet).toContain(".tes-inverse-copy .tes-display:hover");
    expect(stylesheet).toContain(".tes-service-card:is(:hover, :focus-visible)");
    expect(stylesheet).toContain(".tes-service-card__title");
  });

  it("uses inverse foregrounds for the homepage hero, service reveal, and dark media captions", () => {
    expect(home).toContain("tes-inverse-copy max-w-4xl");
    expect(home).toContain("text-[var(--tes-on-inverse)]");
    expect(home).toContain("text-[var(--tes-muted-on-inverse)]");
    expect(serviceCard).toContain("tes-service-card__number");
    expect(serviceCard).toContain("tes-service-card__title");
    expect(serviceCard).toContain("tes-service-card__body");
    expect(serviceCard).toContain("data-mobile-active");
    expect(serviceCard).toContain("IntersectionObserver");
    expect(serviceCard).toContain("isServiceCardInMobileFocus");
    expect(serviceIndexCard).toContain("tes-service-index-card__title");
    expect(serviceIndexCard).toContain("data-mobile-active");
    expect(serviceIndexCard).toContain("IntersectionObserver");
    expect(serviceIndexCard).toContain("isServiceCardInMobileFocus");
    expect(home).toContain("tes-mobile-service-grid");
    expect(servicesIndex).toContain("tes-mobile-service-grid");
    expect(stylesheet).toContain("grid-auto-rows: calc(100svh - 4.5rem)");
    expect(home).not.toContain("--tes-mist");
  });

  it("keeps every audited dark process and media treatment on inverse tokens", () => {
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
