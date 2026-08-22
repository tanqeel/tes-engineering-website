import { describe, expect, it } from "vitest";
import { heroMedia, normalizeHeroMediaIndex } from "./heroMedia";

describe("TES hero media registry", () => {
  it("keeps each selectable hero frame uniquely identifiable and publicly renderable", () => {
    expect(heroMedia.length).toBeGreaterThan(1);
    expect(new Set(heroMedia.map(item => item.id)).size).toBe(heroMedia.length);
    expect(heroMedia.every(item => item.title && item.detail && item.src)).toBe(
      true
    );
    expect(heroMedia.map(item => item.title).join(" ")).not.toMatch(
      /Paul|Tukwila/i
    );
  });

  it("wraps automated rotation indexes without selecting an invalid frame", () => {
    expect(normalizeHeroMediaIndex(heroMedia.length)).toBe(0);
    expect(normalizeHeroMediaIndex(-1)).toBe(heroMedia.length - 1);
  });
});
