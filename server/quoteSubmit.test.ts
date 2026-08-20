import { describe, expect, it, vi } from "vitest";
import type { TrpcContext } from "./_core/context";

const mocks = vi.hoisted(() => ({ createQuoteRequest: vi.fn() }));

vi.mock("./quote", () => ({ createQuoteRequest: mocks.createQuoteRequest }));

import { appRouter } from "./routers";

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

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: { headers: {}, ip: "127.0.0.1" } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("quote.submit attachment boundary", () => {
  it("rejects an oversized tRPC attachment before the persistence function is called", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    await expect(
      caller.quote.submit({
        ...validQuote,
        attachments: [
          {
            originalFilename: "oversized-plan.pdf",
            mimeType: "application/pdf",
            byteSize: 1_500_001,
            base64Data: "A".repeat(2_000_001),
          },
        ],
      })
    ).rejects.toMatchObject({ code: "BAD_REQUEST" });

    expect(mocks.createQuoteRequest).not.toHaveBeenCalled();
  });

  it("rejects an oversized combined attachment payload before the persistence function is called", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    const attachment = (filename: string) => {
      const data = Buffer.alloc(1_200_000, 1);
      return {
        originalFilename: filename,
        mimeType: "application/pdf" as const,
        byteSize: data.length,
        base64Data: data.toString("base64"),
      };
    };

    await expect(
      caller.quote.submit({
        ...validQuote,
        attachments: [attachment("scope-a.pdf"), attachment("scope-b.pdf")],
      })
    ).rejects.toMatchObject({ code: "BAD_REQUEST" });

    expect(mocks.createQuoteRequest).not.toHaveBeenCalled();
  });
});
