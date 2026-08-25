import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const stylesheet = readFileSync(
  fileURLToPath(new URL("./index.css", import.meta.url)),
  "utf8"
);

describe("TES text hover treatment", () => {
  it("applies the orange display-heading text treatment only for precise pointer hover", () => {
    expect(stylesheet).toContain("@media (hover: hover) and (pointer: fine)");
    expect(stylesheet).toContain(".tes-display:hover");
    expect(stylesheet).toContain("color: var(--tes-orange)");
    expect(stylesheet).not.toContain(".tes-display:hover::before");
    expect(stylesheet).toContain(".tes-inverse-copy .tes-display {");
    expect(stylesheet).toContain("color: var(--tes-on-inverse)");
    expect(stylesheet).toContain(".tes-home-hero-overlay");
    expect(stylesheet).toContain(".light .tes-home-hero-overlay");
    expect(stylesheet).toContain(".tes-site :where(");
    expect(stylesheet).toContain(".tes-route-code");
    expect(stylesheet).toContain("color: var(--tes-orange) !important");
    expect(stylesheet).toContain(":not(.tes-button-primary):not(.tes-button-secondary):hover");
    expect(stylesheet).toContain(".tes-site .tes-button-primary :where(*)");
    expect(stylesheet).toContain(".tes-scroll-reveal");
    expect(stylesheet).toContain(".tes-scroll-reveal-item");
    expect(stylesheet).toContain(".tes-mobile-motion-card:active");
    expect(stylesheet).toContain("@media (prefers-reduced-motion: no-preference)");
    expect(stylesheet).toContain("::selection");
  });

  it("keeps inverse-surface secondary CTA text visible instead of inheriting the light theme foreground", () => {
    expect(stylesheet).toContain(".tes-inverse-copy .tes-button-secondary");
    expect(stylesheet).toContain("color: var(--tes-on-inverse)");
    expect(stylesheet).not.toContain(
      ".tes-site .tes-button-secondary :where(*) {\n      color: inherit !important;"
    );
  });
});

describe("TES entrance wordmark treatment", () => {
  it("keeps the wordmark typography stable during the brand reveal", () => {
    expect(stylesheet).toContain(".tes-entrance-wordmark");
    expect(stylesheet).toContain("font-synthesis: none");
    expect(stylesheet).not.toContain("clip-path: inset(0 100% 0 0)");
  });
});

describe("TES entrance exit timing", () => {
  it("allows the tagline to finish its upward exit before the entrance closes", () => {
    expect(stylesheet).toContain(
      '.tes-entrance[data-leaving="true"] .tes-entrance-tagline'
    );
    expect(stylesheet).toContain("transform: translateY(-5rem)");
    expect(stylesheet).toContain("pointer-events: none");
    expect(stylesheet).not.toContain(
      '.tes-entrance[data-leaving="true"] {\n    visibility: hidden'
    );
  });
});

describe("TES cursor behavior", () => {
  it("uses the native arrow across the site while retaining pointer feedback for controls", () => {
    expect(stylesheet).toContain("cursor: default");
    expect(stylesheet).toContain("@apply cursor-pointer");
    expect(stylesheet).not.toContain("cursor: none");
  });
});


describe("TES mobile touch hardening", () => {
  it("clips accidental horizontal overflow without blocking vertical touch panning", () => {
    expect(stylesheet).toContain("overflow-x: clip");
    expect(stylesheet).toContain("overscroll-behavior-x: none");
    expect(stylesheet).toContain("touch-action: pan-y pinch-zoom");
    expect(stylesheet).toContain("@media (prefers-reduced-motion: reduce)");
  });

  it("keeps common responsive media within the available inline width", () => {
    expect(stylesheet).toContain("img,\n  video,\n  iframe");
    expect(stylesheet).toContain("max-width: 100%");
  });

  it("defines a centralized performance-safe TES motion vocabulary", () => {
    expect(stylesheet).toContain("--tes-ease-out:");
    expect(stylesheet).toContain("--tes-ease-move:");
    expect(stylesheet).toContain("--tes-duration-press:");
    expect(stylesheet).toContain("--tes-duration-ui:");
    expect(stylesheet).toContain('.tes-hero-media-control[data-active="true"]');
  });
});
