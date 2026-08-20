import { describe, expect, it } from "vitest";
import { prepareQuoteAttachments } from "./quoteAttachments";

function attachment(filename: string, content: string) {
  return {
    originalFilename: filename,
    mimeType: "application/pdf" as const,
    byteSize: Buffer.byteLength(content),
    base64Data: Buffer.from(content).toString("base64"),
  };
}

describe("prepareQuoteAttachments", () => {
  it("returns validated bytes and sanitized filenames without source payload metadata", () => {
    const prepared = prepareQuoteAttachments([
      attachment("scope plan (rev 1).pdf", "drawing evidence"),
    ]);
    expect(prepared[0]).toMatchObject({
      originalFilename: "scope-plan-rev-1-.pdf",
      byteSize: 16,
    });
    expect(prepared[0]).not.toHaveProperty("base64Data");
  });

  it("rejects tampered byte sizes before any upload can start", () => {
    expect(() =>
      prepareQuoteAttachments([
        { ...attachment("scope.pdf", "drawing evidence"), byteSize: 1 },
      ])
    ).toThrow("size verification");
  });
});
