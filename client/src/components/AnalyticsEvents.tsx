import { useEffect } from "react";

declare global {
  interface Window {
    umami?: { track?: (event: string, data?: Record<string, string>) => void };
  }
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

export default function AnalyticsEvents() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest("a[href]");
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";
      const eventName = resolveTesAnalyticsEvent(href);
      if (!eventName) return;

      window.umami?.track?.(eventName, {
        path: window.location.pathname,
      });
    };

    document.addEventListener("click", handleClick, { capture: true });
    return () =>
      document.removeEventListener("click", handleClick, { capture: true });
  }, []);

  return null;
}
