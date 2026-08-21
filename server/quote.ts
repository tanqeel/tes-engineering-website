import { consentRecords, quoteRequests } from "../drizzle/schema";
import { getDb } from "./db";
import type { QuoteInput } from "./quoteSchema";

export async function createQuoteRequest(input: QuoteInput) {
  const db = await getDb();
  if (!db) throw new Error("Quote intake is temporarily unavailable.");

  return db.transaction(async tx => {
    const [created] = await tx
      .insert(quoteRequests)
      .values({
        name: input.name,
        company: input.company,
        email: input.email,
        phone: input.phone,
        projectType: input.projectType,
        requestedService: input.service,
        projectScope: input.projectScope,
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

    return { id: created.id };
  });
}
