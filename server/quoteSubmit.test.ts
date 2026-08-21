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
  projectType: "Commercial steel canopy",
  service: "Steel Detailing & Shop Drawings",
  projectScope:
    "A coordinated detailing package is required for a small commercial steel canopy scope.",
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

describe("quote.submit message-only boundary", () => {
  it("accepts a valid message-only project enquiry", async () => {
    mocks.createQuoteRequest.mockResolvedValueOnce({ id: 11 });
    const caller = appRouter.createCaller(createPublicContext());

    await expect(caller.quote.submit(validQuote)).resolves.toEqual({
      success: true,
    });
    expect(mocks.createQuoteRequest).toHaveBeenCalledWith(validQuote);
  });

  it("rejects attachment payload fields before persistence", async () => {
    const caller = appRouter.createCaller(createPublicContext());

    await expect(
      caller.quote.submit({
        ...validQuote,
        attachments: [{ originalFilename: "plan.pdf" }],
      })
    ).rejects.toMatchObject({ code: "BAD_REQUEST" });

    expect(mocks.createQuoteRequest).toHaveBeenCalledTimes(1);
  });
});
