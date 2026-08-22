import React from "react";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import TesEntrance from "./TesEntrance";

describe("TesEntrance", () => {
  it("uses document-lifetime state instead of session storage so each refresh can replay the entrance", () => {
    const source = readFileSync(
      fileURLToPath(new URL("./TesEntrance.tsx", import.meta.url)),
      "utf8"
    );

    expect(source).toContain("hasShownEntranceInDocument");
    expect(source).not.toContain("sessionStorage");
    expect(source).toContain('setStage("wiping"), 1500');
    expect(source).toContain('setStage("cleared"), 2020');
    expect(source).toContain('setStage("tagline"), 2200');
    expect(source).toContain("setIsLeaving(true), 3700");
    expect(source).toContain("setIsOpen(false), 4220");
  });

  it("uses only the TES brand lockup first, then only the complete tagline scene", () => {
    const markup = renderToStaticMarkup(<TesEntrance forceOpen />);

    expect(markup).toContain("TOP ENGINEERING SOLUTIONS");
    expect(markup).toContain("Engineering built");
    expect(markup).toContain(">precision.</span>");
    expect(markup).toContain("tes-entrance-wordmark");
    expect(markup).toContain("text-[var(--tes-orange)]");
    expect(markup).not.toContain("tes-entrance-tagline-word");
    expect(markup).toContain('data-stage="brand"');
    expect(markup).toContain('aria-hidden="false"');
    expect(markup).toContain('aria-hidden="true"');
    expect(markup).not.toContain("tes-entrance-grid");
    expect(markup).not.toContain("tes-entrance-rule");
    expect(markup).toContain('role="status"');
  });
});
