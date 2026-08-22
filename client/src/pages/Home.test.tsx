import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const source = readFileSync(
  fileURLToPath(new URL("./Home.tsx", import.meta.url)),
  "utf8"
);

describe("homepage hero brand hierarchy", () => {
  it("keeps the shared header brand and does not render a duplicate compact hero lockup", () => {
    expect(source).toContain("<SiteHeader />");
    expect(source).not.toContain(
      'import BrandMark from "@/components/BrandMark"'
    );
    expect(source).not.toContain('<BrandMark compact tone="light" />');
  });
});
