import { describe, expect, it } from "vitest";
import { isCrawlerRequest, publicAppShell } from "./publicHtml";

describe("public HTML delivery", () => {
  it("serves semantic fallback only to recognised crawlers and gives human visitors a branded non-text bootstrap shell", () => {
    expect(isCrawlerRequest("Googlebot/2.1")).toBe(true);
    expect(isCrawlerRequest("Mozilla/5.0")).toBe(false);
    expect(publicAppShell()).toContain("tes-boot-shell");
    expect(publicAppShell()).toContain("Loading Top Engineering Solutions");
    expect(publicAppShell()).not.toContain("<main>");
  });
});
