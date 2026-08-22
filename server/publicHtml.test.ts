import { describe, expect, it } from "vitest";
import { isCrawlerRequest, publicAppShell } from "./publicHtml";

describe("public HTML delivery", () => {
  it("serves semantic fallback only to recognised crawlers and gives human visitors a non-text bootstrap shell", () => {
    expect(isCrawlerRequest("Googlebot/2.1")).toBe(true);
    expect(isCrawlerRequest("Mozilla/5.0")).toBe(false);
    expect(publicAppShell()).toContain("tes-boot-shell");
    expect(publicAppShell()).toContain('aria-hidden="true"');
    expect(publicAppShell()).not.toContain("Preparing the TES website");
    expect(publicAppShell()).not.toContain(
      "tes-logo-transparent-v2_2381ed84.png"
    );
    expect(publicAppShell()).not.toContain("Loading Top Engineering Solutions");
    expect(publicAppShell()).not.toContain("<main>");
  });
});
