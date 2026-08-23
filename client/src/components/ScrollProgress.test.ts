import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const hooks = vi.hoisted(() => ({
  cleanup: undefined as (() => void) | undefined,
  setProgress: vi.fn(),
}));

vi.mock("react", () => ({
  default: {
    createElement: (type: string, props: Record<string, unknown>) => ({
      props,
      type,
    }),
  },
  useEffect: (effect: () => void | (() => void)) => {
    hooks.cleanup = effect() ?? undefined;
  },
  useState: (initialValue: number) => [initialValue, hooks.setProgress],
}));

import ScrollProgress from "./ScrollProgress";
import { calculateScrollProgress } from "@/lib/scrollProgress";

type ScrollMetrics = {
  clientHeight: number;
  scrollHeight: number;
  scrollTop: number;
};

let documentElement: ScrollMetrics;
let animationFrameCallback: FrameRequestCallback | undefined;
let eventListeners: Map<string, EventListener>;

beforeEach(() => {
  documentElement = {
    clientHeight: 1000,
    scrollHeight: 2000,
    scrollTop: 0,
  };
  animationFrameCallback = undefined;
  eventListeners = new Map();
  hooks.setProgress.mockReset();
  hooks.cleanup = undefined;

  vi.stubGlobal("document", { documentElement });
  vi.stubGlobal("window", {
    addEventListener: vi.fn(
      (type: string, listener: EventListener) => eventListeners.set(type, listener)
    ),
    cancelAnimationFrame: vi.fn(),
    removeEventListener: vi.fn(),
    requestAnimationFrame: vi.fn((callback: FrameRequestCallback) => {
      animationFrameCallback = callback;
      return 1;
    }),
  });
});

afterEach(() => {
  hooks.cleanup?.();
  vi.unstubAllGlobals();
});

describe("calculateScrollProgress", () => {
  it("returns zero when the document cannot scroll", () => {
    expect(calculateScrollProgress(0, 900, 900)).toBe(0);
    expect(calculateScrollProgress(40, 800, 900)).toBe(0);
  });

  it("maps documentElement scrollTop across the scrollable document height", () => {
    expect(calculateScrollProgress(0, 1600, 1000)).toBe(0);
    expect(calculateScrollProgress(300, 1600, 1000)).toBe(0.5);
    expect(calculateScrollProgress(600, 1600, 1000)).toBe(1);
  });

  it("shrinks for an upward scroll and clamps out-of-range positions", () => {
    expect(calculateScrollProgress(180, 1600, 1000)).toBeLessThan(
      calculateScrollProgress(540, 1600, 1000)
    );
    expect(calculateScrollProgress(-10, 1600, 1000)).toBe(0);
    expect(calculateScrollProgress(700, 1600, 1000)).toBe(1);
  });
});

describe("ScrollProgress", () => {
  it("renders a fixed, 3px, decorative, non-interactive line", () => {
    const indicator = ScrollProgress();
    const props = indicator.props as {
      "aria-hidden": string;
      className: string;
      style: { transform: string };
    };

    expect(indicator.type).toBe("div");
    expect(props["aria-hidden"]).toBe("true");
    expect(props.className).toContain("fixed");
    expect(props.className).toContain("top-0");
    expect(props.className).toContain("h-[3px]");
    expect(props.className).toContain("pointer-events-none");
    expect(props.style.transform).toBe("scaleX(0)");
  });

  it("updates from documentElement through one animation frame for scroll and resize events", () => {
    ScrollProgress();

    expect(window.requestAnimationFrame).toHaveBeenCalledTimes(1);
    animationFrameCallback?.(0);
    expect(hooks.setProgress).toHaveBeenLastCalledWith(0);

    documentElement.scrollTop = 750;
    eventListeners.get("scroll")?.(new Event("scroll"));
    eventListeners.get("scroll")?.(new Event("scroll"));
    expect(window.requestAnimationFrame).toHaveBeenCalledTimes(2);
    animationFrameCallback?.(16);
    expect(hooks.setProgress).toHaveBeenLastCalledWith(0.75);

    documentElement.scrollHeight = 3000;
    documentElement.scrollTop = 500;
    eventListeners.get("resize")?.(new Event("resize"));
    expect(window.requestAnimationFrame).toHaveBeenCalledTimes(3);
    animationFrameCallback?.(32);
    expect(hooks.setProgress).toHaveBeenLastCalledWith(0.25);
  });
});
