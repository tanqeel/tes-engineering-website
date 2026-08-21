import { describe, expect, it } from "vitest";
import { quoteInputSchema } from "./quoteSchema";

const validQuote = {
  name: "Ayesha Malik",
  company: "Example Fabrication Ltd",
  email: "ayesha@example.com",
  phone: "+92 300 5357598",
  projectType: "Commercial steel canopy",
  service: "Steel Detailing & Shop Drawings",
  projectScope:
    "A coordinated detailing package is required for a small commercial steel canopy scope.",
  privacyPolicyVersion: "2026-08" as const,
  consentToPrivacy: true as const,
};

describe("quoteInputSchema", () => {
  it("accepts a consented message-only quote request and normalizes blank optional contact fields", () => {
    const result = quoteInputSchema.parse({
      ...validQuote,
      company: "   ",
      phone: "",
    });
    expect(result.company).toBeUndefined();
    expect(result.phone).toBeUndefined();
  });

  it("rejects invalid email, insufficient project message, and missing privacy consent", () => {
    const result = quoteInputSchema.safeParse({
      ...validQuote,
      email: "not-an-email",
      projectScope: "Too short",
      consentToPrivacy: false,
    });
    expect(result.success).toBe(false);
  });

  it("rejects retired attachment and document fields from the public contract", () => {
    const result = quoteInputSchema.safeParse({
      ...validQuote,
      attachments: [{ originalFilename: "canopy-plan.pdf" }],
    });
    expect(result.success).toBe(false);
  });
});
