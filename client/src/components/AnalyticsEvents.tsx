import { useEffect } from "react";
import {
  resolveTesAnalyticsConfig,
  resolveTesAnalyticsEvent,
} from "@/lib/analytics";

declare global {
  interface Window {
    umami?: { track?: (event: string, data?: Record<string, string>) => void };
  }
}

export default function AnalyticsEvents() {
  useEffect(() => {
    const analytics = resolveTesAnalyticsConfig(import.meta.env);
    if (!analytics) return;

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[data-tes-analytics="umami"]'
    );
    if (existingScript) return;

    const script = document.createElement("script");
    script.defer = true;
    script.src = analytics.scriptSrc;
    script.dataset.websiteId = analytics.websiteId;
    script.dataset.tesAnalytics = "umami";
    document.head.appendChild(script);

    return () => script.remove();
  }, []);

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
