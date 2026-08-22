import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const stylesheet = readFileSync(
  fileURLToPath(new URL("./index.css", import.meta.url)),
  "utf8"
);

describe("TES headline hover treatment", () => {
  it("changes only display-heading text colour for precise pointer hover", () => {
    expect(stylesheet).toContain("@media (hover: hover) and (pointer: fine)");
    expect(stylesheet).toContain(".tes-display:hover {");
    expect(stylesheet).toContain("color: var(--tes-paper) !important");
    expect(stylesheet).not.toContain(".tes-display:hover::before");
    expect(stylesheet).toContain("::selection");
  });
});
