import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const source = readFileSync(
  fileURLToPath(new URL("./ProcessPage.tsx", import.meta.url)),
  "utf8"
);

describe("client-facing process page", () => {
  it("explains the core workflow without presenting a fixed universal sequence", () => {
    expect(source).toContain("From project brief to issue-ready steelwork information.");
    expect(source).toContain("A core delivery loop, adjusted to the scope.");
    expect(source).toContain("Choose the modules the project actually needs.");
    expect(source).not.toContain("2D, 3D, and extensible 4D context.");
    expect(source).not.toContain("visualization system scales");
  });

  it("makes project inputs and agreed deliverables explicit", () => {
    expect(source).toContain("Drawings, specifications, models, existing records");
    expect(source).toContain("required service, intended deliverables");
    expect(source).toContain("target issue timing");
  });
});
