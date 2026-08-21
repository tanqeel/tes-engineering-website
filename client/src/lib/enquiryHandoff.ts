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

export function enquiryHandoffText(details: EnquiryHandoffDetails) {
  return [
    "New TES project enquiry",
    "",
    `Name: ${details.name}`,
    details.company ? `Company: ${details.company}` : null,
    `Email: ${details.email}`,
    details.phone ? `Phone: ${details.phone}` : null,
    `Project type: ${details.projectType}`,
    `Service: ${details.service}`,
    "",
    "Project message:",
    details.projectScope,
  ]
    .filter(Boolean)
    .join("\n");
}

export function emailHandoffHref(details: EnquiryHandoffDetails) {
  const subject = `TES enquiry: ${details.projectType}`;
  const body = enquiryHandoffText(details);
  return `mailto:${TES_ENQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function whatsappHandoffHref(details: EnquiryHandoffDetails) {
  return `https://wa.me/${TES_WHATSAPP_NUMBER}?text=${encodeURIComponent(enquiryHandoffText(details))}`;
}
