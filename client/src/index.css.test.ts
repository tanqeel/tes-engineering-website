import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const stylesheet = readFileSync(
  fileURLToPath(new URL("./index.css", import.meta.url)),
  "utf8"
);

describe("TES headline hover treatment", () => {
  it("applies the orange display-heading highlight only for precise pointer hover", () => {
    expect(stylesheet).toContain("@media (hover: hover) and (pointer: fine)");
    expect(stylesheet).toContain(".tes-display:hover::before");
    expect(stylesheet).toContain("background: var(--tes-orange)");
    expect(stylesheet).toContain("::selection");
  });
});
