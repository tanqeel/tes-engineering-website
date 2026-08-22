import { describe, expect, it } from "vitest";
import { approvedReviews } from "./reviews";

describe("approved TES reviews", () => {
  it("includes the client-supplied Kevin Adam review as the twelfth testimonial", () => {
    expect(approvedReviews).toHaveLength(12);
    expect(approvedReviews.at(-1)).toMatchObject({
      id: "review-12",
      name: "Kevin Adam",
      quote:
        "We needed detailed shop drawings for a steel project and TES delivered exactly what our team needed. The detailing was clear, practical and required very little follow-up from our side. Good work and a smooth process overall.",
      services: ["Shop Drawings", "Steel Detailing"],
    });
  });
});
