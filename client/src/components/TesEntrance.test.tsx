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
  });

  it("starts with the TES brand lockup before the clearing and sequential tagline scenes", () => {
    const markup = renderToStaticMarkup(<TesEntrance forceOpen />);

    expect(markup).toContain("TOP ENGINEERING SOLUTIONS");
    expect(markup).toContain(">Engineering</span>");
    expect(markup).toContain(">precision.</span>");
    expect(markup).toContain("tes-entrance-wordmark");
    expect(markup).toContain('data-order="0"');
    expect(markup).toContain('data-order="3"');
    expect(markup).toContain('data-stage="brand"');
    expect(markup).toContain('aria-hidden="false"');
    expect(markup).toContain('aria-hidden="true"');
    expect(markup).toContain('role="status"');
  });
});
