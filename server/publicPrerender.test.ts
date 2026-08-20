import { describe, expect, it } from "vitest";
import { buildPublicHead, escapeHtml } from "./publicPrerender";

describe("public semantic fallback helpers", () => {
  it("escapes dynamic metadata and emits one route-specific crawler head", () => {
    const head = buildPublicHead(
      {
        html: "",
        title: "A < B",
        description: "A & B",
        canonicalPath: "/projects/example",
        status: 200,
      },
      "https://tes.example"
    );
    expect(escapeHtml("<script>&")).toBe("&lt;script&gt;&amp;");
    expect(head).toContain("A &lt; B");
    expect(head).toContain("https://tes.example/projects/example");
    expect(head).toContain('"@type":"Organization"');
  });
});
