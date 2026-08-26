import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const source = readFileSync(
  fileURLToPath(new URL("./ReviewsPage.tsx", import.meta.url)),
  "utf8"
);

describe("client review presentation", () => {
  it("keeps supplied review content while giving the first review stronger hierarchy", () => {
    expect(source).toContain("const [featuredReview, ...additionalReviews] = approvedReviews");
    expect(source).toContain("SELECTED CLIENT PERSPECTIVE");
    expect(source).toContain("additionalReviews.map");
    expect(source).not.toContain("review platforms");
  });
});
