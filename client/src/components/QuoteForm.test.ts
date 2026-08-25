import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const componentSource = readFileSync(
  fileURLToPath(new URL("./QuoteForm.tsx", import.meta.url)),
  "utf8"
);

describe("QuoteForm enquiry handoff", () => {
  it("uses a concise review-and-send confirmation without provider activation copy", () => {
    expect(componentSource).toContain("Review the project details below.");
    expect(componentSource).toContain(
      "Choose the handoff that suits your workflow"
    );
    expect(componentSource).toContain("Open WhatsApp draft");
    expect(componentSource).toContain("Open email draft");
    expect(componentSource).not.toContain("free email notification");
    expect(componentSource).not.toContain(
      "activate it from the first provider email"
    );
  });

  it("announces validation and submission states while preserving explicit field labels", () => {
    expect(componentSource).toContain("aria-busy={submitQuote.isPending}");
    expect(componentSource).toContain('role="status"');
    expect(componentSource).toContain('aria-live="polite"');
    expect(componentSource).toContain('role="alert"');
    expect(componentSource).toContain("cloneElement(children");
    expect(componentSource).toContain('htmlFor={fieldId}');
    expect(componentSource).toContain('className="tes-quote-form space-y-6"');
    expect(componentSource).toContain("tes-recessed-field");
    expect(componentSource).toContain("tes-status-panel");
  });
});
