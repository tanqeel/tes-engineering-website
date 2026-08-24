import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const source = readFileSync(
  fileURLToPath(new URL("./MotionEnhancer.tsx", import.meta.url)),
  "utf8"
);

describe("MotionEnhancer", () => {
  it("uses an intersection observer while protecting reduced-motion visitors and the existing hero reveal", () => {
    expect(source).toContain("prefers-reduced-motion: reduce");
    expect(source).toContain("IntersectionObserver");
    expect(source).toContain(".tes-site main > section");
    expect(source).toContain(".tes-site .tes-mobile-motion-card");
    expect(source).toContain("tes-scroll-reveal-item");
    expect(source).toContain("[data-tes-hero-reveal]");
    expect(source).toContain('data-tes-revealed", "true"');
  });
});
