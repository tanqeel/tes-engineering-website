import { describe, expect, it } from "vitest";
import {
  emailHandoffHref,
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
  it("builds a readable message from the successfully submitted form values", () => {
    expect(enquiryHandoffText(enquiry)).toContain("New TES project enquiry");
    expect(enquiryHandoffText(enquiry)).toContain("Mezzanine steelwork");
  });

  it("creates visitor-controlled email and WhatsApp destinations without an external delivery service", () => {
    expect(emailHandoffHref(enquiry)).toMatch(
      /^mailto:topengineeringsolutions25@gamil\.com\?/
    );
    expect(whatsappHandoffHref(enquiry)).toMatch(
      /^https:\/\/wa\.me\/923005357598\?text=/
    );
  });
});
