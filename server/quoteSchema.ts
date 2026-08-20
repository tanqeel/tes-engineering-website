import { z } from "zod";

const allowedAttachmentMimeTypes = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/csv",
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/acad",
  "application/dxf",
  "application/step",
  "application/x-step",
] as const;

export const MAX_QUOTE_ATTACHMENT_TOTAL_BYTES = 2_000_000;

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
    country: optionalText(96),
    projectType: z.string().trim().min(2).max(160),
    service: z.string().trim().min(2).max(160),
    projectScope: z.string().trim().min(20).max(6000),
    projectSize: optionalText(160),
    timeline: optionalText(160),
    notes: optionalText(6000),
    attachments: z
      .array(
        z.object({
          originalFilename: z.string().trim().min(1).max(160),
          mimeType: z.enum(allowedAttachmentMimeTypes),
          byteSize: z.number().int().positive().max(1_500_000),
          base64Data: z
            .string()
            .min(1)
            .max(2_000_000)
            .regex(/^[A-Za-z0-9+/]+={0,2}$/),
        })
      )
      .max(2)
      .optional()
      .default([]),
    privacyPolicyVersion: z.literal("2026-08"),
    consentToPrivacy: z.literal(true),
  })
  .superRefine((value, ctx) => {
    const totalAttachmentBytes = value.attachments.reduce(
      (total, attachment) => total + attachment.byteSize,
      0
    );
    if (totalAttachmentBytes > MAX_QUOTE_ATTACHMENT_TOTAL_BYTES) {
      ctx.addIssue({
        code: "custom",
        path: ["attachments"],
        message: "Quote attachments exceed the total upload limit.",
      });
    }
  });

export type QuoteInput = z.infer<typeof quoteInputSchema>;
