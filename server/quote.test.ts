import { afterEach, describe, expect, it, vi } from "vitest";
import {
  consentRecords,
  quoteAttachments,
  quoteRequests,
} from "../drizzle/schema";

const mocks = vi.hoisted(() => ({
  getDb: vi.fn(),
  storagePut: vi.fn(),
}));

vi.mock("./db", () => ({ getDb: mocks.getDb }));
vi.mock("./storage", () => ({ storagePut: mocks.storagePut }));

import { createQuoteRequest } from "./quote";

const quoteInput = {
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
  attachments: [
    {
      originalFilename: "canopy-plan.pdf",
      mimeType: "application/pdf" as const,
      byteSize: Buffer.byteLength("drawing evidence"),
      base64Data: Buffer.from("drawing evidence").toString("base64"),
    },
  ],
  privacyPolicyVersion: "2026-08" as const,
  consentToPrivacy: true as const,
};

function buildFakeDb() {
  const quoteValues = vi.fn(() => ({
    $returningId: vi.fn().mockResolvedValue([{ id: 42 }]),
  }));
  const consentValues = vi.fn().mockResolvedValue([]);
  const attachmentValues = vi.fn().mockResolvedValue([]);
  const tx = {
    insert: vi.fn((table: unknown) => {
      if (table === quoteRequests) return { values: quoteValues };
      if (table === consentRecords) return { values: consentValues };
      if (table === quoteAttachments) return { values: attachmentValues };
      throw new Error("Unexpected table");
    }),
  };
  const db = { transaction: vi.fn(callback => callback(tx)) };
  return { db, tx, quoteValues, consentValues, attachmentValues };
}

afterEach(() => vi.resetAllMocks());

describe("createQuoteRequest", () => {
  it("uploads first and then commits enquiry, consent, and metadata-only attachment rows atomically", async () => {
    const fake = buildFakeDb();
    mocks.getDb.mockResolvedValue(fake.db);
    mocks.storagePut.mockResolvedValue({
      key: "private-quote-attachments/key.pdf",
      url: "/manus-storage/private",
    });

    await expect(createQuoteRequest(quoteInput)).resolves.toEqual({ id: 42 });
    expect(mocks.storagePut).toHaveBeenCalledTimes(1);
    expect(fake.db.transaction).toHaveBeenCalledTimes(1);
    expect(JSON.stringify(fake.quoteValues.mock.calls[0][0])).not.toContain(
      "base64Data"
    );
    expect(fake.attachmentValues).toHaveBeenCalledWith([
      expect.objectContaining({
        quoteRequestId: 42,
        storageKey: "private-quote-attachments/key.pdf",
        originalFilename: "canopy-plan.pdf",
        byteSize: Buffer.byteLength("drawing evidence"),
      }),
    ]);
  });

  it("does not begin a database transaction when storage upload fails", async () => {
    const fake = buildFakeDb();
    mocks.getDb.mockResolvedValue(fake.db);
    mocks.storagePut.mockRejectedValue(new Error("storage unavailable"));

    await expect(createQuoteRequest(quoteInput)).rejects.toThrow(
      "storage unavailable"
    );
    expect(fake.db.transaction).not.toHaveBeenCalled();
    expect(fake.tx.insert).not.toHaveBeenCalled();
  });
});
