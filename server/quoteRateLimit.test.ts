import { describe, expect, it } from "vitest";
import { createQuoteRateLimiter } from "./quoteRateLimit";

describe("createQuoteRateLimiter", () => {
  it("allows bounded submissions, blocks the next one, and resets after the window", () => {
    const limiter = createQuoteRateLimiter(2, 1_000);
    expect(limiter.consume("visitor", 1_000).allowed).toBe(true);
    expect(limiter.consume("visitor", 1_100).allowed).toBe(true);
    expect(limiter.consume("visitor", 1_200)).toMatchObject({
      allowed: false,
      retryAfterSeconds: 1,
    });
    expect(limiter.consume("visitor", 2_000).allowed).toBe(true);
  });
});
