import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { getCapabilityVisual } from "@/content/capabilityVisuals";
import {
  activateMobileServiceCard,
  clearMobileServiceCard,
  isServiceCardInMobileFocus,
  subscribeToMobileServiceFocus,
} from "@/lib/serviceVisualActivation";

type ServiceIndexVisualCardProps = {
  slug: string;
  index: number;
  detail: {
    overline: string;
    name: string;
    summary: string;
  };
};

export default function ServiceIndexVisualCard({
  slug,
  index,
  detail,
}: ServiceIndexVisualCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [mobileActive, setMobileActive] = useState(false);
  const visual = getCapabilityVisual(slug);
  const mobileFocusId = `services:${slug}`;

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
      className="tes-service-index-card tes-mobile-motion-card group relative isolate overflow-hidden bg-[var(--tes-surface)] p-6 transition-colors outline-none hover:bg-[var(--tes-inverse-surface)] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--tes-orange)] sm:p-8"
      data-mobile-active={mobileActive ? "true" : undefined}
      data-mobile-visual-isolation-release="370f1599"
      data-visual-release="service-image-repair-22b08e05"
      href={`/services/${slug}`}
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
            className={`absolute inset-0 -z-10 bg-[linear-gradient(145deg,oklch(0.08_0.02_247_/_0.82),oklch(0.08_0.02_247_/_0.34)_62%,oklch(0.08_0.02_247_/_0.18))] transition-opacity duration-300 ease-out group-hover:opacity-100 group-focus:opacity-100 motion-reduce:transition-none ${mobileActive ? "opacity-100" : "opacity-0"}`}
            aria-hidden="true"
          />
        </>
      )}
      <div className="relative flex items-start justify-between gap-5">
        <span className="tes-service-index-card__number text-[0.64rem] font-bold tracking-[0.14em] text-[var(--tes-orange)]">
          {String(index + 1).padStart(2, "0")}
        </span>
        <ArrowUpRight
          className="tes-service-index-card__arrow size-5 text-[var(--tes-muted)] transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </div>
      <p className="tes-service-index-card__overline mt-12 text-[0.64rem] font-bold tracking-[0.13em] text-[var(--tes-muted)]">
        {detail.overline}
      </p>
      <h2 className="tes-service-index-card__title mt-3 font-['Space_Grotesk'] text-3xl font-semibold leading-[0.95] tracking-[-0.05em] text-[var(--tes-on-surface)] sm:text-4xl">
        {detail.name}
      </h2>
      <p className="tes-service-index-card__summary mt-5 max-w-xl text-sm leading-6 text-[var(--tes-muted)]">
        {detail.summary}
      </p>
      <span className="tes-service-index-card__link mt-8 inline-flex text-[0.64rem] font-bold tracking-[0.14em] text-[var(--tes-on-surface)]">
        View service page
      </span>
    </a>
  );
}
