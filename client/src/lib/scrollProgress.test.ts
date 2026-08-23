import { describe, expect, it } from "vitest";
import { documentScrollProgress } from "./scrollProgress";

describe("documentScrollProgress", () => {
  it("maps the full scrollable document range to a clamped 0-to-1 progress value", () => {
    expect(documentScrollProgress(0, 2400, 800)).toBe(0);
    expect(documentScrollProgress(800, 2400, 800)).toBe(0.5);
    expect(documentScrollProgress(1600, 2400, 800)).toBe(1);
    expect(documentScrollProgress(-50, 2400, 800)).toBe(0);
    expect(documentScrollProgress(1800, 2400, 800)).toBe(1);
  });

  it("remains empty when the document cannot scroll", () => {
    expect(documentScrollProgress(0, 800, 800)).toBe(0);
  });
});
