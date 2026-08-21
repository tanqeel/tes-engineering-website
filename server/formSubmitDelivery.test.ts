import { afterEach, describe, expect, it, vi } from "vitest";
import { deliverQuoteWithFormSubmit } from "./formSubmitDelivery";

const quote = {
  name: "Ayesha Malik",
  company: "Example Fabrication Ltd",
  email: "ayesha@example.com",
  phone: "+92 300 5357598",
  projectType: "Commercial steel canopy",
  service: "Steel Detailing & Shop Drawings",
  projectScope:
    "A coordinated detailing package is required for the canopy scope.",
  privacyPolicyVersion: "2026-08" as const,
  consentToPrivacy: true as const,
};

afterEach(() => vi.unstubAllGlobals());

describe("deliverQuoteWithFormSubmit", () => {
  it("submits only the validated enquiry fields to the free provider endpoint", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    await expect(deliverQuoteWithFormSubmit(quote)).resolves.toBe("queued");
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining("https://formsubmit.co/ajax/"),
      expect.objectContaining({ method: "POST" })
    );
    const request = fetchMock.mock.calls[0]?.[1] as RequestInit;
    expect(String(request.body)).toContain("Commercial steel canopy");
    expect(String(request.body)).toContain('"_captcha":"false"');
  });

  it("does not turn provider failure into a failed enquiry persistence path", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));

    await expect(deliverQuoteWithFormSubmit(quote)).resolves.toBe(
      "unavailable"
    );
  });
});
