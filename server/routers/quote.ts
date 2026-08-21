import { TRPCError } from "@trpc/server";
import { deliverQuoteWithFormSubmit } from "../formSubmitDelivery";
import { createQuoteRequest } from "../quote";
import { createQuoteRateLimiter } from "../quoteRateLimit";
import { quoteInputSchema } from "../quoteSchema";
import { notifyOwner } from "../_core/notification";
import { publicProcedure, router } from "../_core/trpc";

const rateLimiter = createQuoteRateLimiter();

function submissionKey(
  headers: Record<string, string | string[] | undefined>,
  fallback: string | undefined
) {
  const forwarded = headers["x-forwarded-for"];
  const raw = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  return raw?.split(",")[0]?.trim() || fallback || "anonymous";
}

function quoteNotification(input: {
  name: string;
  company?: string;
  email: string;
  phone?: string;
  projectType: string;
  service: string;
  projectScope: string;
}) {
  const contact = [input.name, input.company, input.email, input.phone]
    .filter(Boolean)
    .join(" · ");

  return {
    title: `New TES enquiry — ${input.service}`,
    content: [
      "A new TES project enquiry has been saved.",
      `Contact: ${contact}`,
      `Project type: ${input.projectType}`,
      `Requested service: ${input.service}`,
      "Project message:",
      input.projectScope,
    ].join("\n"),
  };
}

export const quoteRouter = router({
  submit: publicProcedure
    .input(quoteInputSchema)
    .mutation(async ({ ctx, input }) => {
      const decision = rateLimiter.consume(
        submissionKey(ctx.req.headers, ctx.req.ip)
      );
      if (!decision.allowed) {
        throw new TRPCError({
          code: "TOO_MANY_REQUESTS",
          message: `Please wait ${decision.retryAfterSeconds} seconds before submitting another enquiry.`,
        });
      }

      await createQuoteRequest(input);

      try {
        const delivered = await notifyOwner(quoteNotification(input));
        if (!delivered) {
          console.warn("[Quote] Owner notification was not accepted.");
        }
      } catch (error) {
        console.warn("[Quote] Owner notification could not be sent:", error);
      }

      const emailDelivery = await deliverQuoteWithFormSubmit(input);
      return { success: true, emailDelivery } as const;
    }),
});
