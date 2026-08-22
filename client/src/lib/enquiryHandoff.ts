export type EnquiryHandoffDetails = {
  name: string;
  company?: string;
  email: string;
  phone?: string;
  projectType: string;
  service: string;
  projectScope: string;
};

export const TES_ENQUIRY_EMAIL = "topengineeringsolutions25@gamil.com";
export const TES_WHATSAPP_NUMBER = "923005357598";

export function enquiryHandoffSubject(details: EnquiryHandoffDetails) {
  return `New TES project enquiry — ${details.projectType}`;
}

export function enquiryHandoffSummary(details: EnquiryHandoffDetails) {
  return [
    { label: "Name", value: details.name },
    details.company ? { label: "Company", value: details.company } : null,
    { label: "Email", value: details.email },
    details.phone ? { label: "Phone", value: details.phone } : null,
    { label: "Project type", value: details.projectType },
    { label: "Requested service", value: details.service },
  ].filter((item): item is { label: string; value: string } => Boolean(item));
}

export function enquiryHandoffText(details: EnquiryHandoffDetails) {
  return [
    "TES PROJECT ENQUIRY",
    "",
    "CONTACT DETAILS",
    ...enquiryHandoffSummary(details).map(
      item => `${item.label}: ${item.value}`
    ),
    "",
    "PROJECT REQUIREMENT",
    `Project type: ${details.projectType}`,
    `Requested service: ${details.service}`,
    "",
    "Project message:",
    details.projectScope,
    "",
    `Please reply directly to: ${details.email}`,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");
}

export function emailHandoffHref(details: EnquiryHandoffDetails) {
  const subject = enquiryHandoffSubject(details);
  const body = enquiryHandoffText(details);
  return `mailto:${TES_ENQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function whatsappHandoffHref(details: EnquiryHandoffDetails) {
  return `https://wa.me/${TES_WHATSAPP_NUMBER}?text=${encodeURIComponent(enquiryHandoffText(details))}`;
}
