import type { QuoteInput } from "./quoteSchema";

const TES_ENQUIRY_EMAIL = "topengineeringsolutions25@gamil.com";
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${encodeURIComponent(TES_ENQUIRY_EMAIL)}`;

export type EmailDeliveryStatus = "queued" | "unavailable";

/**
 * Free provider-backed delivery. The provider sends the recipient a one-time
 * activation message on first use; a provider outage must never invalidate an
 * enquiry already persisted by TES.
 */
export async function deliverQuoteWithFormSubmit(
  input: QuoteInput
): Promise<EmailDeliveryStatus> {
  try {
    const response = await fetch(FORMSUBMIT_ENDPOINT, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: input.name,
        company: input.company || "Not provided",
        email: input.email,
        phone: input.phone || "Not provided",
        project_type: input.projectType,
        service: input.service,
        project_message: input.projectScope,
        _subject: `New TES enquiry: ${input.projectType}`,
        _replyto: input.email,
        _template: "table",
        // TES validates and rate-limits the upstream tRPC request before this
        // server-side delivery attempt, so an interactive provider challenge
        // would be unusable and does not add protection at this boundary.
        _captcha: "false",
      }),
      signal: AbortSignal.timeout(8_000),
    });

    return response.ok ? "queued" : "unavailable";
  } catch {
    return "unavailable";
  }
}
