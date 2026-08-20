import { describe, expect, it, vi } from "vitest";
import { applySecurityHeaders } from "./securityHeaders";

describe("TES secure response headers", () => {
  it("sets clickjacking, browser-capability, and non-indexing boundaries for private paths", () => {
    const headers = new Map<string, string>();
    const next = vi.fn();
    applySecurityHeaders(
      { path: "/api/trpc" } as never,
      {
        setHeader: (key: string, value: string) => headers.set(key, value),
      } as never,
      next
    );
    expect(headers.get("X-Frame-Options")).toBe("DENY");
    expect(headers.get("X-Content-Type-Options")).toBe("nosniff");
    expect(headers.get("X-Robots-Tag")).toBe("noindex, nofollow");
    expect(headers.get("Permissions-Policy")).toContain("camera=()");
    expect(next).toHaveBeenCalledOnce();
  });
});
