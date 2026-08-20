import { TRPCError } from "@trpc/server";
import { createQuoteRequest } from "../quote";
import { createQuoteRateLimiter } from "../quoteRateLimit";
import { quoteInputSchema } from "../quoteSchema";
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
      return { success: true } as const;
    }),
});
