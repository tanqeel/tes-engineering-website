type AnalyticsEnvironment = {
  VITE_ANALYTICS_ENDPOINT?: string;
  VITE_ANALYTICS_WEBSITE_ID?: string;
};

export function resolveTesAnalyticsConfig(env: unknown) {
  const variables = env as AnalyticsEnvironment;
  const endpoint = variables.VITE_ANALYTICS_ENDPOINT?.trim().replace(/\/+$/, "");
  const websiteId = variables.VITE_ANALYTICS_WEBSITE_ID?.trim();

  if (!endpoint || !websiteId) return null;

  return {
    scriptSrc: `${endpoint}/umami`,
    websiteId,
  };
}

export function resolveTesAnalyticsEvent(href: string) {
  if (href.startsWith("mailto:")) return "contact_email_click";
  if (href.startsWith("tel:")) return "contact_phone_click";
  if (href.includes("wa.me") || href.includes("whatsapp")) {
    return "contact_whatsapp_click";
  }
  if (href === "/contact" || href.startsWith("/contact?")) {
    return "quote_cta_click";
  }
  if (href === "/projects" || href.startsWith("/projects/")) {
    return "project_explore_click";
  }
  if (href.startsWith("/services/")) return "service_explore_click";
  return null;
}
