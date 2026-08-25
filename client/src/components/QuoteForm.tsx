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
import { cloneElement, useId, useState, type ReactElement } from "react";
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
      setSuccess(true);
    },
  });

  function onSubmit(values: QuoteFormValues) {
    setSuccess(false);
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
      className="tes-quote-form space-y-6"
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
      aria-busy={submitQuote.isPending}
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
            <option>Connection Detailing</option>
            <option>General Arrangement & Erection Drawings</option>
            <option>Fabrication Drawings</option>
            <option>As-Built Drawings</option>
            <option>BOM & Material Lists</option>
            <option>Full Trade Takeoffs</option>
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

      <label className="flex items-start gap-3 text-xs leading-5 text-[var(--tes-muted)]">
        <input
          className="tes-check-control mt-1 size-4 accent-[var(--tes-orange)]"
          type="checkbox"
          {...form.register("consentToPrivacy")}
        />
        <span>
          I agree that TES may use these details only to respond to this project
          enquiry.
        </span>
      </label>
      {form.formState.errors.consentToPrivacy?.message && (
        <p className="text-xs text-[var(--tes-orange-soft)]" role="alert">
          {form.formState.errors.consentToPrivacy.message}
        </p>
      )}

      {success && handoff && (
        <div
          className="tes-status-panel p-4 text-sm text-[var(--tes-on-surface)]"
          role="status"
          aria-live="polite"
        >
          <p className="flex items-start gap-2">
            <CheckCircle2
              className="mt-0.5 size-4 shrink-0 text-[var(--tes-cyan)]"
              aria-hidden="true"
            />
            <span>
              <strong>Check your details below.</strong> Your enquiry is ready
              as a complete draft. Choose your preferred option to open it in
              WhatsApp or email, make any final edits, and send it directly to
              TES.
            </span>
          </p>
          <div className="mt-4 grid gap-px border border-[var(--tes-line)] bg-[var(--tes-line)] sm:grid-cols-2">
            {enquiryHandoffSummary(handoff).map(item => (
              <div
                className="bg-[var(--tes-surface-raised)] px-3 py-2.5"
                key={item.label}
              >
                <p className="text-[0.58rem] font-bold uppercase tracking-[0.12em] text-[var(--tes-muted)]">
                  {item.label}
                </p>
                <p className="mt-1 break-words text-xs leading-5 text-[var(--tes-on-surface)]">
                  {item.value}
                </p>
              </div>
            ))}
            <div className="bg-[var(--tes-surface-raised)] px-3 py-2.5 sm:col-span-2">
              <p className="text-[0.58rem] font-bold uppercase tracking-[0.12em] text-[var(--tes-muted)]">
                Project message
              </p>
              <p className="mt-1 whitespace-pre-wrap break-words text-xs leading-5 text-[var(--tes-on-surface)]">
                {handoff.projectScope}
              </p>
            </div>
          </div>
          <div className="mt-4 pl-6">
            <p className="mb-2 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-[var(--tes-muted)]">
              Choose how you would like to send your enquiry
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                className="tes-button-primary !px-3 !py-2 !text-[0.67rem]"
                href={whatsappHandoffHref(handoff)}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle className="size-3.5" aria-hidden="true" />
                Open WhatsApp draft
              </a>
              <a
                className="tes-button-secondary !px-3 !py-2 !text-[0.67rem]"
                href={emailHandoffHref(handoff)}
              >
                <Mail className="size-3.5" aria-hidden="true" />
                Open email draft
              </a>
            </div>
          </div>
        </div>
      )}
      {submitQuote.error && (
        <p
          className="flex items-center gap-2 border border-[var(--tes-orange)] bg-[oklch(0.32_0.06_45_/_0.2)] p-3 text-sm text-[var(--tes-on-surface)]"
          role="alert"
        >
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
  children: ReactElement<{
    id?: string;
    "aria-describedby"?: string;
    "aria-invalid"?: boolean;
  }>;
}) {
  const fieldId = useId();
  const errorId = `${fieldId}-error`;
  return (
    <div className={`block ${className}`}>
      <label
        className="tes-field-label mb-2 block text-[0.64rem] font-bold tracking-[0.12em] text-[var(--tes-muted)]"
        htmlFor={fieldId}
      >
        {label}
      </label>
      <span className="tes-recessed-field block [&_input]:w-full [&_input]:border [&_input]:border-[var(--tes-line)] [&_input]:bg-[var(--tes-surface)] [&_input]:px-3 [&_input]:py-3 [&_input]:text-sm [&_input]:text-[var(--tes-on-surface)] [&_input]:outline-none [&_input:focus]:border-[var(--tes-cyan)] [&_select]:w-full [&_select]:border [&_select]:border-[var(--tes-line)] [&_select]:bg-[var(--tes-surface)] [&_select]:px-3 [&_select]:py-3 [&_select]:text-sm [&_select]:text-[var(--tes-on-surface)] [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:border [&_textarea]:border-[var(--tes-line)] [&_textarea]:bg-[var(--tes-surface)] [&_textarea]:px-3 [&_textarea]:py-3 [&_textarea]:text-sm [&_textarea]:leading-6 [&_textarea]:text-[var(--tes-on-surface)] [&_textarea]:outline-none [&_textarea:focus]:border-[var(--tes-cyan)]">
        {cloneElement(children, {
          id: fieldId,
          "aria-describedby": error ? errorId : undefined,
          "aria-invalid": Boolean(error),
        })}
      </span>
      {error && (
        <span
          className="mt-1 block text-xs text-[var(--tes-orange-soft)]"
          id={errorId}
          role="alert"
        >
          {error}
        </span>
      )}
    </div>
  );
}
