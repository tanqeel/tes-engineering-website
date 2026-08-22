import { zodResolver } from "@hookform/resolvers/zod";
import { trpc } from "@/lib/trpc";
import {
  emailHandoffHref,
  enquiryHandoffSummary,
  type EnquiryHandoffDetails,
  whatsappHandoffHref,
} from "@/lib/enquiryHandoff";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const formSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(160),
  company: z.string().trim().max(255),
  email: z.string().trim().email("Enter a valid email address.").max(320),
  phone: z.string().trim().max(64),
  projectType: z.string().trim().min(2, "Describe the project type.").max(160),
  service: z.string().trim().min(2, "Choose a service.").max(160),
  projectScope: z
    .string()
    .trim()
    .min(20, "Please provide a brief project message.")
    .max(6000),
  consentToPrivacy: z.boolean().refine(value => value, {
    message: "Privacy consent is required to submit an enquiry.",
  }),
});

type QuoteFormValues = z.infer<typeof formSchema>;

function asOptional(value: string) {
  return value.trim() || undefined;
}

export default function QuoteForm() {
  const [success, setSuccess] = useState(false);
  const [handoff, setHandoff] = useState<EnquiryHandoffDetails | null>(null);
  const [emailDelivery, setEmailDelivery] = useState<
    "queued" | "unavailable" | null
  >(null);
  const form = useForm<QuoteFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      projectType: "",
      service: "",
      projectScope: "",
      consentToPrivacy: false,
    },
  });
  const submitQuote = trpc.quote.submit.useMutation({
    onSuccess: result => {
      form.reset();
      setEmailDelivery(result.emailDelivery);
      setSuccess(true);
    },
  });

  function onSubmit(values: QuoteFormValues) {
    setSuccess(false);
    setEmailDelivery(null);
    const details = {
      name: values.name.trim(),
      company: asOptional(values.company),
      email: values.email.trim(),
      phone: asOptional(values.phone),
      projectType: values.projectType.trim(),
      service: values.service.trim(),
      projectScope: values.projectScope.trim(),
      privacyPolicyVersion: "2026-08" as const,
      consentToPrivacy: true as const,
    };
    setHandoff(details);
    submitQuote.mutate(details);
  }

  return (
    <form
      className="space-y-6"
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" error={form.formState.errors.name?.message}>
          <input {...form.register("name")} autoComplete="name" />
        </Field>
        <Field label="Company">
          <input {...form.register("company")} autoComplete="organization" />
        </Field>
        <Field label="Email" error={form.formState.errors.email?.message}>
          <input
            {...form.register("email")}
            autoComplete="email"
            inputMode="email"
          />
        </Field>
        <Field label="Phone">
          <input
            {...form.register("phone")}
            autoComplete="tel"
            inputMode="tel"
          />
        </Field>
        <Field
          label="Project type"
          error={form.formState.errors.projectType?.message}
        >
          <input
            {...form.register("projectType")}
            placeholder="e.g. steel canopy, mezzanine"
          />
        </Field>
        <Field label="Service" error={form.formState.errors.service?.message}>
          <select {...form.register("service")} defaultValue="">
            <option value="" disabled>
              Select the main service
            </option>
            <option>Structural Steel Design</option>
            <option>3D Steel Modeling & Detailing</option>
            <option>Steel Detailing & Shop Drawings</option>
            <option>Fabrication Data & CNC Outputs</option>
            <option>Quantity Takeoff, BOQ & Material Estimation</option>
            <option>Steel Cost Estimation & Procurement Support</option>
          </select>
        </Field>
        <Field
          label="Project message"
          error={form.formState.errors.projectScope?.message}
          className="sm:col-span-2"
        >
          <textarea
            {...form.register("projectScope")}
            rows={6}
            placeholder="Tell us about the structural scope, required deliverables, and your preferred next step."
          />
        </Field>
      </div>

      <label className="flex items-start gap-3 text-xs leading-5 text-[var(--tes-ice)]">
        <input
          className="mt-1 size-4 accent-[var(--tes-orange)]"
          type="checkbox"
          {...form.register("consentToPrivacy")}
        />
        <span>
          I agree that TES may use these details only to respond to this project
          enquiry.
        </span>
      </label>
      {form.formState.errors.consentToPrivacy?.message && (
        <p className="text-xs text-[var(--tes-orange-soft)]">
          {form.formState.errors.consentToPrivacy.message}
        </p>
      )}

      {success && handoff && (
        <div className="border border-[var(--tes-cyan)] bg-[oklch(0.3_0.05_205_/_0.25)] p-4 text-sm text-[var(--tes-paper)]">
          <p className="flex items-start gap-2">
            <CheckCircle2
              className="mt-0.5 size-4 shrink-0 text-[var(--tes-cyan)]"
              aria-hidden="true"
            />
            <span>
              Your enquiry has been saved and organized into the draft below.
              {emailDelivery === "queued"
                ? " TES has also requested a free email notification; the recipient must activate it from the first provider email before future inbox delivery begins."
                : " The free email provider could not confirm delivery right now, so please use WhatsApp or email below as a direct follow-up."}{" "}
              Choose an app to open the complete pre-filled message. You can
              review and send it yourself; nothing is sent a second time
              automatically.
            </span>
          </p>
          <div className="mt-4 grid gap-px border border-[var(--tes-line)] bg-[var(--tes-line)] sm:grid-cols-2">
            {enquiryHandoffSummary(handoff).map(item => (
              <div
                className="bg-[var(--tes-deep)] px-3 py-2.5"
                key={item.label}
              >
                <p className="text-[0.58rem] font-bold uppercase tracking-[0.12em] text-[var(--tes-ice)]">
                  {item.label}
                </p>
                <p className="mt-1 break-words text-xs leading-5 text-[var(--tes-paper)]">
                  {item.value}
                </p>
              </div>
            ))}
            <div className="bg-[var(--tes-deep)] px-3 py-2.5 sm:col-span-2">
              <p className="text-[0.58rem] font-bold uppercase tracking-[0.12em] text-[var(--tes-ice)]">
                Project message
              </p>
              <p className="mt-1 whitespace-pre-wrap break-words text-xs leading-5 text-[var(--tes-paper)]">
                {handoff.projectScope}
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2 pl-6">
            <a
              className="tes-button-primary !px-3 !py-2 !text-[0.67rem]"
              href={whatsappHandoffHref(handoff)}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle className="size-3.5" aria-hidden="true" />
              Open prepared WhatsApp draft
            </a>
            <a
              className="tes-button-secondary !px-3 !py-2 !text-[0.67rem]"
              href={emailHandoffHref(handoff)}
            >
              <Mail className="size-3.5" aria-hidden="true" />
              Open prepared email draft
            </a>
          </div>
        </div>
      )}
      {submitQuote.error && (
        <p className="flex items-center gap-2 border border-[var(--tes-orange)] bg-[oklch(0.32_0.06_45_/_0.2)] p-3 text-sm text-[var(--tes-paper)]">
          <AlertCircle
            className="size-4 text-[var(--tes-orange)]"
            aria-hidden="true"
          />
          {submitQuote.error.message}
        </p>
      )}

      <button
        className="tes-button-primary w-full sm:w-auto"
        type="submit"
        disabled={submitQuote.isPending}
      >
        {submitQuote.isPending ? (
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="size-4" aria-hidden="true" />
        )}
        {submitQuote.isPending ? "Sending enquiry" : "Send project message"}
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  className = "",
  children,
}: {
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-[0.64rem] font-bold tracking-[0.12em] text-[var(--tes-ice)]">
        {label}
      </span>
      <span className="block [&_input]:w-full [&_input]:border [&_input]:border-[var(--tes-line)] [&_input]:bg-[oklch(0.125_0.018_247_/_0.25)] [&_input]:px-3 [&_input]:py-3 [&_input]:text-sm [&_input]:text-[var(--tes-paper)] [&_input]:outline-none [&_input:focus]:border-[var(--tes-cyan)] [&_select]:w-full [&_select]:border [&_select]:border-[var(--tes-line)] [&_select]:bg-[var(--tes-deep)] [&_select]:px-3 [&_select]:py-3 [&_select]:text-sm [&_select]:text-[var(--tes-paper)] [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:border [&_textarea]:border-[var(--tes-line)] [&_textarea]:bg-[oklch(0.125_0.018_247_/_0.25)] [&_textarea]:px-3 [&_textarea]:py-3 [&_textarea]:text-sm [&_textarea]:leading-6 [&_textarea]:text-[var(--tes-paper)] [&_textarea]:outline-none [&_textarea:focus]:border-[var(--tes-cyan)]">
        {children}
      </span>
      {error && (
        <span className="mt-1 block text-xs text-[var(--tes-orange-soft)]">
          {error}
        </span>
      )}
    </label>
  );
}
