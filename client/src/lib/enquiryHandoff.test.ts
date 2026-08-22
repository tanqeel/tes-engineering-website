import { describe, expect, it } from "vitest";
import {
  emailHandoffHref,
  enquiryHandoffSubject,
  enquiryHandoffSummary,
  enquiryHandoffText,
  whatsappHandoffHref,
} from "./enquiryHandoff";

const enquiry = {
  name: "Ayesha Khan",
  company: "Example Steelwork",
  email: "ayesha@example.com",
  phone: "+92 300 5357598",
  projectType: "Mezzanine steelwork",
  service: "Steel Detailing & Shop Drawings",
  projectScope:
    "Please advise on coordination and fabrication drawing deliverables.",
};

describe("enquiry handoff links", () => {
  it("builds a structured professional draft from the successfully submitted form values", () => {
    expect(enquiryHandoffSubject(enquiry)).toBe(
      "New TES project enquiry — Mezzanine steelwork"
    );
    expect(enquiryHandoffSummary(enquiry)).toEqual([
      { label: "Name", value: "Ayesha Khan" },
      { label: "Company", value: "Example Steelwork" },
      { label: "Email", value: "ayesha@example.com" },
      { label: "Phone", value: "+92 300 5357598" },
      { label: "Project type", value: "Mezzanine steelwork" },
      {
        label: "Requested service",
        value: "Steel Detailing & Shop Drawings",
      },
    ]);
    expect(enquiryHandoffText(enquiry)).toBe(
      [
        "TES PROJECT ENQUIRY",
        "",
        "CONTACT DETAILS",
        "Name: Ayesha Khan",
        "Company: Example Steelwork",
        "Email: ayesha@example.com",
        "Phone: +92 300 5357598",
        "Project type: Mezzanine steelwork",
        "Requested service: Steel Detailing & Shop Drawings",
        "",
        "PROJECT REQUIREMENT",
        "Project type: Mezzanine steelwork",
        "Requested service: Steel Detailing & Shop Drawings",
        "",
        "Project message:",
        "Please advise on coordination and fabrication drawing deliverables.",
        "",
        "Please reply directly to: ayesha@example.com",
      ].join("\n")
    );
  });

  it("omits optional contact lines without leaving an incomplete draft", () => {
    const draft = enquiryHandoffText({
      ...enquiry,
      company: undefined,
      phone: undefined,
    });

    expect(draft).not.toContain("Company:");
    expect(draft).not.toContain("Phone:");
    expect(
      enquiryHandoffSummary({
        ...enquiry,
        company: undefined,
        phone: undefined,
      })
    ).toHaveLength(4);
  });

  it("creates visitor-controlled email and WhatsApp destinations without an external delivery service", () => {
    const emailHref = emailHandoffHref(enquiry);
    const whatsappHref = whatsappHandoffHref(enquiry);

    expect(emailHref).toMatch(/^mailto:topengineeringsolutions25@gamil\.com\?/);
    expect(whatsappHref).toMatch(/^https:\/\/wa\.me\/923005357598\?text=/);
    expect(decodeURIComponent(emailHref)).toContain(
      "subject=New TES project enquiry — Mezzanine steelwork"
    );
    expect(decodeURIComponent(emailHref)).toContain("TES PROJECT ENQUIRY");
    expect(decodeURIComponent(whatsappHref)).toContain("CONTACT DETAILS");
  });
});
