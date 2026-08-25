import { describe, expect, it } from "vitest";
import {
  activateMobileServiceCard,
  clearMobileServiceCard,
  isServiceCardInMobileFocus,
  subscribeToMobileServiceFocus,
} from "./serviceVisualActivation";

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

  it("keeps a single service card active when an adjacent card receives focus", () => {
    const states: Array<string | null> = [];
    const unsubscribe = subscribeToMobileServiceFocus(activeCardId => {
      states.push(activeCardId);
    });

    activateMobileServiceCard("home:04");
    activateMobileServiceCard("home:05");
    clearMobileServiceCard("home:04");
    clearMobileServiceCard("home:05");
    unsubscribe();

    expect(states).toEqual([null, "home:04", "home:05", null]);
  });
});
