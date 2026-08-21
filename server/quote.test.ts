import { afterEach, describe, expect, it, vi } from "vitest";
import { consentRecords, quoteRequests } from "../drizzle/schema";

const mocks = vi.hoisted(() => ({ getDb: vi.fn() }));

vi.mock("./db", () => ({ getDb: mocks.getDb }));

import { createQuoteRequest } from "./quote";

const quoteInput = {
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

function buildFakeDb() {
  const quoteValues = vi.fn(() => ({
    $returningId: vi.fn().mockResolvedValue([{ id: 42 }]),
  }));
  const consentValues = vi.fn().mockResolvedValue([]);
  const tx = {
    insert: vi.fn((table: unknown) => {
      if (table === quoteRequests) return { values: quoteValues };
      if (table === consentRecords) return { values: consentValues };
      throw new Error("Unexpected table");
    }),
  };
  const db = { transaction: vi.fn(callback => callback(tx)) };
  return { db, tx, quoteValues, consentValues };
}

afterEach(() => vi.resetAllMocks());

describe("createQuoteRequest", () => {
  it("commits a message-only enquiry and its privacy consent atomically", async () => {
    const fake = buildFakeDb();
    mocks.getDb.mockResolvedValue(fake.db);

    await expect(createQuoteRequest(quoteInput)).resolves.toEqual({ id: 42 });
    expect(fake.db.transaction).toHaveBeenCalledTimes(1);
    expect(fake.quoteValues).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Ayesha Malik",
        requestedService: "Steel Detailing & Shop Drawings",
        projectScope: quoteInput.projectScope,
      })
    );
    expect(fake.consentValues).toHaveBeenCalledWith(
      expect.objectContaining({
        quoteRequestId: 42,
        consentType: "quote-intake-privacy",
        granted: true,
      })
    );
  });

  it("rejects the enquiry when the database is unavailable", async () => {
    mocks.getDb.mockResolvedValue(null);
    await expect(createQuoteRequest(quoteInput)).rejects.toThrow(
      "Quote intake is temporarily unavailable."
    );
  });
});
