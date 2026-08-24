import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const source = readFileSync(
  fileURLToPath(new URL("./WorkflowRail.tsx", import.meta.url)),
  "utf8"
);

describe("workflow rail interaction", () => {
  it("keeps a click-selected stage active after a hover preview ends", () => {
    expect(source).toContain("const [selectedIndex, setSelectedIndex] = useState(0)");
    expect(source).toContain("const [previewIndex, setPreviewIndex] = useState<number | null>(null)");
    expect(source).toContain("const activeIndex = previewIndex ?? selectedIndex");
    expect(source).toContain("onClick={() => setSelectedIndex(index)}");
    expect(source).toContain("onMouseLeave={() => setPreviewIndex(null)}");
    expect(source).toContain("aria-pressed={selectedIndex === index}");
  });
});
