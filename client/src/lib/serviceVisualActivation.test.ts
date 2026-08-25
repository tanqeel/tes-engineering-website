import { describe, expect, it } from "vitest";
import { isServiceCardInMobileFocus } from "./serviceVisualActivation";

function mobileEntry(isIntersecting = true) {
  return {
    isIntersecting,
  } as Pick<IntersectionObserverEntry, "isIntersecting">;
}

describe("isServiceCardInMobileFocus", () => {
  it("activates a card only while it intersects the exclusive centre focus band", () => {
    expect(isServiceCardInMobileFocus(mobileEntry(true))).toBe(true);
  });

  it("resets a card when it leaves the centre focus band", () => {
    expect(isServiceCardInMobileFocus(mobileEntry(false))).toBe(false);
  });
});
