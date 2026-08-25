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

  it("removes the field sheet while retaining compact media controls on smaller screens", () => {
    expect(source).not.toContain('import EngineeringFieldLedger from "@/components/EngineeringFieldLedger"');
    expect(source).not.toContain("<EngineeringFieldLedger");
    expect(source).toContain("tes-home-hero-overlay");
    expect(source).toContain("tes-hero-media-control");
  });

  it("uses the shared Bauhaus hero hierarchy for the refreshed homepage headline", () => {
    expect(source).toContain(
      'className="tes-display mt-6 max-w-4xl text-[clamp(3.35rem,8.2vw,7.85rem)] font-semibold leading-[0.86]"'
    );
    expect(source).not.toContain(
      'className="tes-display mt-6 max-w-4xl bg-[var(--tes-orange)]'
    );
    expect(source).toContain("Engineering detail, made tangible.");
    expect(source).toContain("bg-[var(--tes-media-scrim)]");
    expect(source).toContain("tes-home-hero-blue-block");
    expect(source).toContain("tes-bauhaus-triangle--hero");
  });

  it("does not reintroduce retro-only marquee, counter, rainbow, or construction elements", () => {
    expect(source).not.toContain("retro-marquee");
    expect(source).not.toContain("retro-hot-badge");
    expect(source).not.toContain("retro-rainbow");
    expect(source).not.toContain("retro-hit-counter");
    expect(source).not.toContain("retro-construction-panel");
  });
});
