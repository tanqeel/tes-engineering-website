import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { getCapabilityVisual } from "@/content/capabilityVisuals";
import {
  activateMobileServiceCard,
  clearMobileServiceCard,
  isServiceCardInMobileFocus,
  subscribeToMobileServiceFocus,
} from "@/lib/serviceVisualActivation";

type ServiceVisualCardProps = {
  service: {
    number: string;
    title: string;
    body: string;
    href: string;
    visualSlug: string;
  };
};

// Final service-visual release marker; interaction behavior remains unchanged.
export default function ServiceVisualCard({ service }: ServiceVisualCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [mobileActive, setMobileActive] = useState(false);
  const visual = getCapabilityVisual(service.visualSlug);
  const mobileFocusId = `home:${service.visualSlug}`;

  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
      return;
    }

    const mediaQuery = window.matchMedia("(hover: none), (max-width: 767px)");
    if (!mediaQuery.matches || !cardRef.current) return;

    const card = cardRef.current;
    const unsubscribe = subscribeToMobileServiceFocus(activeCardId => {
      setMobileActive(activeCardId === mobileFocusId);
    });
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry && isServiceCardInMobileFocus(entry)) {
          activateMobileServiceCard(mobileFocusId);
        } else {
          clearMobileServiceCard(mobileFocusId);
        }
      },
      {
        root: null,
        rootMargin: "-49% 0px -49% 0px",
        threshold: 0.01,
      },
    );

    observer.observe(card);

    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (!event.matches) setMobileActive(false);
    };
    mediaQuery.addEventListener?.("change", handleMediaChange);

    return () => {
      observer.disconnect();
      clearMobileServiceCard(mobileFocusId);
      unsubscribe();
      mediaQuery.removeEventListener?.("change", handleMediaChange);
    };
  }, [mobileFocusId]);

  return (
    <a
      ref={cardRef}
      className="tes-service-card tes-mobile-motion-card group relative isolate overflow-hidden border-b border-r border-[oklch(0.25_0.025_246_/_0.16)] p-6 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--tes-orange)]"
      data-mobile-active={mobileActive ? "true" : undefined}
      data-mobile-visual-isolation-release="370f1599"
      data-visual-release="service-image-repair-22b08e05"
      href={service.href}
    >
      {visual && (
        <>
          <img
            className={`absolute inset-0 -z-10 size-full object-cover transition-[opacity,transform] duration-300 ease-out group-hover:scale-[1.025] group-hover:opacity-100 group-focus:opacity-100 motion-reduce:transition-none ${visual.visualTreatment === "technical-sheet" ? "tes-service-visual--technical-sheet" : ""} ${mobileActive ? "opacity-100" : "opacity-0"}`}
            src={visual.imageUrl}
            alt=""
            aria-hidden="true"
            loading="lazy"
          />
          <span
            className={`absolute inset-0 -z-10 bg-[linear-gradient(145deg,oklch(0.08_0.02_247_/_0.78),oklch(0.08_0.02_247_/_0.34)_62%,oklch(0.08_0.02_247_/_0.2))] transition-opacity duration-300 ease-out group-hover:opacity-100 group-focus:opacity-100 motion-reduce:transition-none ${mobileActive ? "opacity-100" : "opacity-0"}`}
            aria-hidden="true"
          />
        </>
      )}
      <span className="tes-service-card__number text-[0.62rem] font-bold tracking-[0.14em] text-[var(--tes-cyan)]">
        {service.number}
      </span>
      <h3 className="tes-service-card__title mt-10 font-['Space_Grotesk'] text-2xl font-semibold tracking-[-0.05em]">
        {service.title}
      </h3>
      <p className="tes-service-card__body mt-4 text-sm leading-6 text-[oklch(0.31_0.03_246)]">
        {service.body}
      </p>
      <ArrowUpRight
        className="mt-8 size-4 text-[var(--tes-orange)] transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
        aria-hidden="true"
      />
    </a>
  );
}
