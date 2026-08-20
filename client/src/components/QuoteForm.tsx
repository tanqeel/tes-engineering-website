import { zodResolver } from "@hookform/resolvers/zod";
import { trpc } from "@/lib/trpc";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Paperclip,
  Send,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const MAX_FILE_BYTES = 1_500_000;
const MAX_TOTAL_FILE_BYTES = 2_000_000;
const allowedMimeTypes = new Set([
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
]);

const formSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(160),
  company: z.string().trim().max(255),
  email: z.string().trim().email("Enter a valid email address.").max(320),
  phone: z.string().trim().max(64),
  country: z.string().trim().max(96),
  projectType: z.string().trim().min(2, "Describe the project type.").max(160),
  service: z.string().trim().min(2, "Choose a service.").max(160),
  projectScope: z
    .string()
    .trim()
    .min(20, "Please provide at least a brief project scope.")
    .max(6000),
  projectSize: z.string().trim().max(160),
  timeline: z.string().trim().max(160),
  notes: z.string().trim().max(6000),
  consentToPrivacy: z.boolean().refine(value => value, {
    message: "Privacy consent is required to submit an enquiry.",
  }),
});

type QuoteFormValues = z.infer<typeof formSchema>;
type PreparedAttachment = {
  originalFilename: string;
  mimeType:
    | "application/pdf"
    | "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    | "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    | "text/csv"
    | "image/jpeg"
    | "image/png"
    | "image/webp"
    | "application/acad"
    | "application/dxf"
    | "application/step"
    | "application/x-step";
  byteSize: number;
  base64Data: string;
};

function asOptional(value: string) {
  return value.trim() || undefined;
}

function fileToBase64(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () =>
      reject(new Error("A selected file could not be read."));
    reader.onload = () => resolve(String(reader.result).split(",")[1] || "");
    reader.readAsDataURL(file);
  });
}

export default function QuoteForm() {
  const attachmentInputRef = useRef<HTMLInputElement>(null);
  const [attachments, setAttachments] = useState<PreparedAttachment[]>([]);
  const [attachmentError, setAttachmentError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const form = useForm<QuoteFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      country: "",
      projectType: "",
      service: "",
      projectScope: "",
      projectSize: "",
      timeline: "",
      notes: "",
      consentToPrivacy: false,
    },
  });
  const submitQuote = trpc.quote.submit.useMutation({
    onSuccess: () => {
      form.reset();
      setAttachments([]);
      setSuccess(true);
    },
  });

  async function handleFiles(files: FileList | null) {
    if (!files) return;
    setAttachmentError(null);
    setSuccess(false);
    const selected = Array.from(files);
    if (attachments.length + selected.length > 2) {
      setAttachmentError("Attach up to two files per enquiry.");
      return;
    }
    if (selected.some(file => !allowedMimeTypes.has(file.type))) {
      setAttachmentError(
        "Use PDF, CSV, XLSX, DOCX, JPG, PNG, WebP, DWG, DXF, or STEP files only."
      );
      return;
    }
    if (selected.some(file => file.size > MAX_FILE_BYTES)) {
      setAttachmentError("Each file must be 1.5 MB or smaller.");
      return;
    }
    if (
      attachments.reduce((total, file) => total + file.byteSize, 0) +
        selected.reduce((total, file) => total + file.size, 0) >
      MAX_TOTAL_FILE_BYTES
    ) {
      setAttachmentError("The combined file total must be 2 MB or smaller.");
      return;
    }

    const prepared = await Promise.all(
      selected.map(async file => ({
        originalFilename: file.name,
        mimeType: file.type as PreparedAttachment["mimeType"],
        byteSize: file.size,
        base64Data: await fileToBase64(file),
      }))
    );
    setAttachments(current => [...current, ...prepared]);
    if (attachmentInputRef.current) attachmentInputRef.current.value = "";
  }

  function onSubmit(values: QuoteFormValues) {
    setSuccess(false);
    submitQuote.mutate({
      name: values.name.trim(),
      company: asOptional(values.company),
      email: values.email.trim(),
      phone: asOptional(values.phone),
      country: asOptional(values.country),
      projectType: values.projectType.trim(),
      service: values.service.trim(),
      projectScope: values.projectScope.trim(),
      projectSize: asOptional(values.projectSize),
      timeline: asOptional(values.timeline),
      notes: asOptional(values.notes),
      attachments,
      privacyPolicyVersion: "2026-08",
      consentToPrivacy: true,
    });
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
        <Field label="Country">
          <input {...form.register("country")} autoComplete="country-name" />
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
        <Field
          label="Service"
          error={form.formState.errors.service?.message}
          className="sm:col-span-2"
        >
          <select {...form.register("service")} defaultValue="">
            <option value="" disabled>
              Select the main service
            </option>
            <option>Structural Steel Detailing</option>
            <option>3D Modeling</option>
            <option>Quantity Takeoff & Estimation</option>
            <option>Shop Drawing Production</option>
            <option>IFC/BIM Coordination</option>
            <option>Fabrication-Ready Output</option>
          </select>
        </Field>
        <Field
          label="Project scope"
          error={form.formState.errors.projectScope?.message}
          className="sm:col-span-2"
        >
          <textarea
            {...form.register("projectScope")}
            rows={5}
            placeholder="Describe the structural scope, deliverables, and coordination needs."
          />
        </Field>
        <Field label="Size">
          <input
            {...form.register("projectSize")}
            placeholder="e.g. tonnage, area, member count"
          />
        </Field>
        <Field label="Timeline">
          <input
            {...form.register("timeline")}
            placeholder="e.g. tender, fabrication release"
          />
        </Field>
        <Field label="Notes" className="sm:col-span-2">
          <textarea
            {...form.register("notes")}
            rows={3}
            placeholder="Optional project context or preferred contact method."
          />
        </Field>
      </div>

      <div className="border border-dashed border-[var(--tes-line)] bg-[oklch(0.125_0.018_247_/_0.22)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-[var(--tes-paper)]">
              Optional private supporting files
            </p>
            <p className="mt-1 text-xs leading-5 text-[var(--tes-ice)]">
              Up to 2 files, 1.5 MB each, 2 MB combined. Files stay private and
              are not published.
            </p>
          </div>
          <label className="tes-button-secondary min-h-9 px-3 text-[0.62rem]">
            <Paperclip className="size-3.5" aria-hidden="true" /> Add files
            <input
              ref={attachmentInputRef}
              className="sr-only"
              type="file"
              multiple
              accept=".pdf,.csv,.xlsx,.docx,.jpg,.jpeg,.png,.webp,.dwg,.dxf,.step,.stp"
              onChange={event => void handleFiles(event.target.files)}
            />
          </label>
        </div>
        {attachmentError && (
          <p className="mt-3 flex items-center gap-2 text-xs text-[var(--tes-orange-soft)]">
            <AlertCircle className="size-3.5" aria-hidden="true" />
            {attachmentError}
          </p>
        )}
        {attachments.length > 0 && (
          <ul
            className="mt-4 space-y-2"
            aria-label="Selected private attachments"
          >
            {attachments.map((file, index) => (
              <li
                className="flex items-center justify-between gap-3 border-t border-[var(--tes-line)] pt-2 text-xs text-[var(--tes-paper)]"
                key={`${file.originalFilename}-${index}`}
              >
                <span className="truncate">
                  {file.originalFilename}{" "}
                  <span className="text-[var(--tes-ice)]">
                    · {Math.ceil(file.byteSize / 1024)} KB
                  </span>
                </span>
                <button
                  className="p-1 text-[var(--tes-ice)] transition-colors hover:text-[var(--tes-orange)]"
                  type="button"
                  onClick={() =>
                    setAttachments(current =>
                      current.filter((_, fileIndex) => fileIndex !== index)
                    )
                  }
                >
                  <X className="size-4" aria-hidden="true" />
                  <span className="sr-only">
                    Remove {file.originalFilename}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <label className="flex items-start gap-3 text-xs leading-5 text-[var(--tes-ice)]">
        <input
          className="mt-1 size-4 accent-[var(--tes-orange)]"
          type="checkbox"
          {...form.register("consentToPrivacy")}
        />
        <span>
          I agree that TES may use these details only to respond to this project
          enquiry and handle any private supporting files.
        </span>
      </label>
      {form.formState.errors.consentToPrivacy?.message && (
        <p className="text-xs text-[var(--tes-orange-soft)]">
          {form.formState.errors.consentToPrivacy.message}
        </p>
      )}

      {success && (
        <p className="flex items-center gap-2 border border-[var(--tes-cyan)] bg-[oklch(0.3_0.05_205_/_0.25)] p-3 text-sm text-[var(--tes-paper)]">
          <CheckCircle2
            className="size-4 text-[var(--tes-cyan)]"
            aria-hidden="true"
          />
          Enquiry received. TES will respond using the contact details you
          provided.
        </p>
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
        {submitQuote.isPending ? "Sending enquiry" : "Send secure enquiry"}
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
