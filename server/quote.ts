import {
  consentRecords,
  quoteAttachments,
  quoteRequests,
} from "../drizzle/schema";
import { getDb } from "./db";
import {
  prepareQuoteAttachments,
  type PreparedQuoteAttachment,
} from "./quoteAttachments";
import type { QuoteInput } from "./quoteSchema";
import { storagePut } from "./storage";

export async function createQuoteRequest(input: QuoteInput) {
  const db = await getDb();
  if (!db) throw new Error("Quote intake is temporarily unavailable.");

  const preparedAttachments = prepareQuoteAttachments(input.attachments);
  const uploadNamespace = crypto.randomUUID();
  const uploadedAttachments: Array<
    PreparedQuoteAttachment & { storageKey: string }
  > = [];

  // Upload first. If a storage operation fails, no quote or consent record has
  // been written. Managed storage does not expose deletion; unreferenced keys
  // have no database or UI path and are therefore inaccessible to the product.
  for (const attachment of preparedAttachments) {
    const uploaded = await storagePut(
      `private-quote-attachments/${uploadNamespace}/${attachment.originalFilename}`,
      attachment.data,
      attachment.mimeType
    );
    uploadedAttachments.push({ ...attachment, storageKey: uploaded.key });
  }

  return db.transaction(async tx => {
    const [created] = await tx
      .insert(quoteRequests)
      .values({
        name: input.name,
        company: input.company,
        email: input.email,
        phone: input.phone,
        country: input.country,
        projectType: input.projectType,
        requestedService: input.service,
        projectScope: input.projectScope,
        projectSize: input.projectSize,
        timeline: input.timeline,
        notes: input.notes,
        privacyPolicyVersion: input.privacyPolicyVersion,
      })
      .$returningId();

    if (!created?.id)
      throw new Error("Quote intake could not create an enquiry.");

    await tx.insert(consentRecords).values({
      quoteRequestId: created.id,
      consentType: "quote-intake-privacy",
      policyVersion: input.privacyPolicyVersion,
      granted: true,
    });

    if (uploadedAttachments.length > 0) {
      await tx.insert(quoteAttachments).values(
        uploadedAttachments.map(attachment => ({
          quoteRequestId: created.id,
          storageKey: attachment.storageKey,
          originalFilename: attachment.originalFilename,
          mimeType: attachment.mimeType,
          byteSize: attachment.byteSize,
        }))
      );
    }

    return { id: created.id };
  });
}
