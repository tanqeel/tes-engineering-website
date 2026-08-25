import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const pageSource = readFileSync(
  fileURLToPath(new URL("./InformationPage.tsx", import.meta.url)),
  "utf8"
);

describe("privacy and enquiry handling content", () => {
  it("retains the approved privacy statement without third-party delivery disclosure", () => {
    expect(pageSource).toContain("Privacy and enquiry handling");
    expect(pageSource).toContain(
      "Project details stay on the private side of the boundary."
    );
    expect(pageSource).toContain(
      "TES uses information supplied through the project-enquiry path to understand and respond to the stated engineering scope with care."
    );
    expect(pageSource).not.toContain("Free email delivery");
    expect(pageSource).not.toContain("FormSubmit");
  });
});
