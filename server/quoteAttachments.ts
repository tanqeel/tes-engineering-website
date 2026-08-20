import {
  MAX_QUOTE_ATTACHMENT_TOTAL_BYTES,
  type QuoteInput,
} from "./quoteSchema";

const MAX_ATTACHMENT_BYTES = 1_500_000;

export type PreparedQuoteAttachment = {
  originalFilename: string;
  mimeType: QuoteInput["attachments"][number]["mimeType"];
  byteSize: number;
  data: Buffer;
};

function cleanFilename(filename: string) {
  return (
    filename
      .replace(/[^A-Za-z0-9._-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 160) || "attachment"
  );
}

/** Decode and validate user-supplied attachment data before any persistence occurs. */
export function prepareQuoteAttachments(
  attachments: QuoteInput["attachments"]
): PreparedQuoteAttachment[] {
  let totalBytes = 0;

  return attachments.map(attachment => {
    const data = Buffer.from(attachment.base64Data, "base64");
    if (
      data.length !== attachment.byteSize ||
      data.length > MAX_ATTACHMENT_BYTES
    ) {
      throw new Error("A quote attachment did not pass size verification.");
    }

    totalBytes += data.length;
    if (totalBytes > MAX_QUOTE_ATTACHMENT_TOTAL_BYTES) {
      throw new Error("Quote attachments exceed the total upload limit.");
    }

    return {
      originalFilename: cleanFilename(attachment.originalFilename),
      mimeType: attachment.mimeType,
      byteSize: data.length,
      data,
    };
  });
}
