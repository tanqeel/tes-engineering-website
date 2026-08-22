import { describe, expect, it } from "vitest";
import { reviewPresentation } from "./reviewPresentation";

describe("client-review presentation", () => {
  it("uses polished context without presenting a review as a project outcome", () => {
    expect(reviewPresentation).toEqual({
      eyebrow: "Client perspectives",
      title: "Good engineering begins with clear communication.",
      description:
        "A selection of client feedback on the experience of working with TES.",
      actionLabel: "Explore client perspectives",
    });
    expect(reviewPresentation.description).not.toContain("project outcome");
    expect(reviewPresentation.description).not.toContain("approved reviews");
  });
});
