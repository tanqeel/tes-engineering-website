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

  it("uses the engineering field ledger on desktop and compact media controls on smaller screens", () => {
    expect(source).toContain('import EngineeringFieldLedger from "@/components/EngineeringFieldLedger"');
    expect(source).toContain("<EngineeringFieldLedger");
    expect(source).toContain('className="hidden lg:block"');
    expect(source).toContain("tes-hero-media-control");
  });

  it("retains the approved orange precision panel behind the homepage headline", () => {
    expect(source).toContain('bg-[var(--tes-orange)]');
    expect(source).toContain('text-[var(--tes-deep)]');
    expect(source).toContain("Engineering built on precision.");
  });
});
