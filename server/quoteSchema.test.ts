import { describe, expect, it } from "vitest";
import { quoteInputSchema } from "./quoteSchema";

const validQuote = {
  name: "Ayesha Malik",
  company: "Example Fabrication Ltd",
  email: "ayesha@example.com",
  phone: "+92 300 5357598",
  country: "Pakistan",
  projectType: "Commercial steel canopy",
  service: "Structural Steel Detailing",
  projectScope:
    "A coordinated detailing package is required for a small commercial steel canopy scope.",
  projectSize: "Under 100 tonnes",
  timeline: "Within four weeks",
  notes: "Please contact us by email first.",
  privacyPolicyVersion: "2026-08" as const,
  consentToPrivacy: true as const,
};

describe("quoteInputSchema", () => {
  it("accepts a complete consented quote request and normalizes optional blank fields", () => {
    const result = quoteInputSchema.parse({
      ...validQuote,
      company: "   ",
      phone: "",
    });
    expect(result.company).toBeUndefined();
    expect(result.phone).toBeUndefined();
    expect(result.attachments).toEqual([]);
  });

  it("rejects invalid email, insufficient scope, and missing privacy consent", () => {
    const result = quoteInputSchema.safeParse({
      ...validQuote,
      email: "not-an-email",
      projectScope: "Too short",
      consentToPrivacy: false,
    });
    expect(result.success).toBe(false);
  });

  it("accepts only bounded allowlisted private attachment metadata", () => {
    const base64Data = Buffer.from("drawing evidence").toString("base64");
    const result = quoteInputSchema.parse({
      ...validQuote,
      attachments: [
        {
          originalFilename: "canopy-plan.pdf",
          mimeType: "application/pdf",
          byteSize: Buffer.byteLength("drawing evidence"),
          base64Data,
        },
      ],
    });
    expect(result.attachments).toHaveLength(1);
  });

  it("rejects a file that exceeds the 1.5 MB base64 submission boundary", () => {
    const result = quoteInputSchema.safeParse({
      ...validQuote,
      attachments: [
        {
          originalFilename: "oversized-plan.pdf",
          mimeType: "application/pdf",
          byteSize: 1_500_001,
          base64Data: "A".repeat(2_000_001),
        },
      ],
    });
    expect(result.success).toBe(false);
  });

  it("rejects two individually valid attachments when their combined payload exceeds 2 MB", () => {
    const attachment = (filename: string) => {
      const data = Buffer.alloc(1_200_000, 1);
      return {
        originalFilename: filename,
        mimeType: "application/pdf" as const,
        byteSize: data.length,
        base64Data: data.toString("base64"),
      };
    };
    const result = quoteInputSchema.safeParse({
      ...validQuote,
      attachments: [attachment("scope-a.pdf"), attachment("scope-b.pdf")],
    });
    expect(result.success).toBe(false);
  });
});
