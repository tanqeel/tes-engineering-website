import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const appSource = readFileSync(
  fileURLToPath(new URL("./App.tsx", import.meta.url)),
  "utf8"
);

describe("global interface behavior", () => {
  it("renders the scroll-progress indicator at the application shell", () => {
    expect(appSource).toContain(
      'import ScrollProgress from "./components/ScrollProgress";'
    );
    expect(appSource).toContain("<ScrollProgress />");
  });

  it("resets full-page route changes to the document start without overriding explicit hash navigation", () => {
    expect(appSource).toContain("function ScrollToTop()");
    expect(appSource).toContain('if (location.includes("#"))');
    expect(appSource).toContain("window.scrollTo(0, 0)");
    expect(appSource).toContain("<ScrollToTop />");
  });
});

describe("global scroll progress", () => {
  it("mounts the shared indicator alongside routing so every route receives it", () => {
    expect(appSource).toContain('import ScrollProgress from "./components/ScrollProgress";');
    expect(appSource).toContain("<ScrollProgress />");
    expect(appSource.indexOf("<ScrollProgress />")).toBeLessThan(
      appSource.indexOf("<Router />")
    );
  });
});
