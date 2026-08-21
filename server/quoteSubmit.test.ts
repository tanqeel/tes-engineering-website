import { describe, expect, it, vi } from "vitest";
import type { TrpcContext } from "./_core/context";

const mocks = vi.hoisted(() => ({
  createQuoteRequest: vi.fn(),
  notifyOwner: vi.fn(),
  deliverQuoteWithFormSubmit: vi.fn(),
}));

vi.mock("./quote", () => ({ createQuoteRequest: mocks.createQuoteRequest }));
vi.mock("./_core/notification", () => ({ notifyOwner: mocks.notifyOwner }));
vi.mock("./formSubmitDelivery", () => ({
  deliverQuoteWithFormSubmit: mocks.deliverQuoteWithFormSubmit,
}));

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
    mocks.notifyOwner.mockResolvedValueOnce(true);
    mocks.deliverQuoteWithFormSubmit.mockResolvedValueOnce("queued");
    const caller = appRouter.createCaller(createPublicContext());

    await expect(caller.quote.submit(validQuote)).resolves.toEqual({
      success: true,
      emailDelivery: "queued",
    });
    expect(mocks.createQuoteRequest).toHaveBeenCalledWith(validQuote);
    expect(mocks.notifyOwner).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "New TES enquiry — Steel Detailing & Shop Drawings",
        content: expect.stringContaining("Ayesha Malik"),
      })
    );
    expect(mocks.deliverQuoteWithFormSubmit).toHaveBeenCalledWith(validQuote);
  });

  it("keeps the public success response when the owner alert is unavailable", async () => {
    mocks.createQuoteRequest.mockResolvedValueOnce({ id: 12 });
    mocks.notifyOwner.mockResolvedValueOnce(false);
    mocks.deliverQuoteWithFormSubmit.mockResolvedValueOnce("unavailable");
    const caller = appRouter.createCaller(createPublicContext());

    await expect(caller.quote.submit(validQuote)).resolves.toEqual({
      success: true,
      emailDelivery: "unavailable",
    });
  });

  it("keeps the public success response when owner alert delivery throws", async () => {
    mocks.createQuoteRequest.mockResolvedValueOnce({ id: 13 });
    mocks.notifyOwner.mockRejectedValueOnce(new Error("notification offline"));
    mocks.deliverQuoteWithFormSubmit.mockResolvedValueOnce("queued");
    const warning = vi
      .spyOn(console, "warn")
      .mockImplementation(() => undefined);
    const caller = appRouter.createCaller(createPublicContext());

    await expect(caller.quote.submit(validQuote)).resolves.toEqual({
      success: true,
      emailDelivery: "queued",
    });

    expect(warning).toHaveBeenCalledWith(
      "[Quote] Owner notification could not be sent:",
      expect.any(Error)
    );
    warning.mockRestore();
  });

  it("rejects attachment payload fields before persistence", async () => {
    mocks.createQuoteRequest.mockClear();
    const caller = appRouter.createCaller(createPublicContext());

    await expect(
      caller.quote.submit({
        ...validQuote,
        attachments: [{ originalFilename: "plan.pdf" }],
      })
    ).rejects.toMatchObject({ code: "BAD_REQUEST" });

    expect(mocks.createQuoteRequest).not.toHaveBeenCalled();
  });
});
