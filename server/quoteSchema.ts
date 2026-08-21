import { z } from "zod";

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform(value => value || undefined);

export const quoteInputSchema = z
  .object({
    name: z.string().trim().min(2).max(160),
    company: optionalText(255),
    email: z.string().trim().email().max(320),
    phone: optionalText(64),
    projectType: z.string().trim().min(2).max(160),
    service: z.string().trim().min(2).max(160),
    projectScope: z.string().trim().min(20).max(6000),
    privacyPolicyVersion: z.literal("2026-08"),
    consentToPrivacy: z.literal(true),
  })
  .strict();

export type QuoteInput = z.infer<typeof quoteInputSchema>;
