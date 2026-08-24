import { useLayoutEffect } from "react";
import { useLocation } from "wouter";

/**
 * Adds a lightweight scroll-reveal cadence to route sections without hiding
 * content when JavaScript or reduced motion is unavailable. The existing hero
 * reveal is deliberately excluded so its GSAP sequence remains authoritative.
 */
export default function MotionEnhancer() {
  const [location] = useLocation();

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(".tes-site main > section")
    ).filter(section => !section.querySelector("[data-tes-hero-reveal]"));

    const mobileItems = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".tes-site .tes-mobile-motion-card"
      )
    );

    if (sections.length === 0 && mobileItems.length === 0) return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.setAttribute("data-tes-revealed", "true");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    sections.forEach((section, index) => {
      section.classList.add("tes-scroll-reveal");
      section.style.setProperty(
        "--tes-reveal-delay",
        `${Math.min(index * 45, 180)}ms`
      );
      observer.observe(section);
    });

    mobileItems.forEach((item, index) => {
      item.classList.add("tes-scroll-reveal-item");
      item.style.setProperty(
        "--tes-reveal-delay",
        `${Math.min((index % 4) * 55, 165)}ms`
      );
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, [location]);

  return null;
}
