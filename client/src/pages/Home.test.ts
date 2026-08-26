import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const source = readFileSync(
  fileURLToPath(new URL("./Home.tsx", import.meta.url)),
  "utf8"
);

describe("client-facing homepage hierarchy", () => {
  it("connects buyer needs to services, process, project evidence, and enquiries", () => {
    expect(source).toContain("fabricators, contractors, engineers, estimators");
    expect(source).toContain("From scope and inputs to agreed deliverables.");
    expect(source).toContain("Selected project work, shown through technical output views.");
    expect(source).toContain("Tell TES what the next project needs.");
  });

  it("removes the repetitive decorative workflow section", () => {
    expect(source).not.toContain("WorkflowVisualSequence");
    expect(source).not.toContain("A paced visual sequence introduces");
  });
});
