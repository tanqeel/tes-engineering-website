import { gsap } from "gsap";
import React, { type ReactNode, useLayoutEffect, useRef } from "react";

type EngineeringStoryMotionProps = {
  children: ReactNode;
};

/**
 * A deliberately narrow GSAP enhancement for the homepage engineering story.
 * It is disabled for visitors who request reduced motion and never hides the
 * semantic content before JavaScript is available.
 */
export default function EngineeringStoryMotion({
  children,
}: EngineeringStoryMotionProps) {
  const scope = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = gsap.context(() => {
      const targets = gsap.utils.toArray<HTMLElement>("[data-tes-hero-reveal]");
      gsap.fromTo(
        targets,
        { autoAlpha: 0, y: 22 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.68,
          ease: "power3.out",
          stagger: 0.07,
          clearProps: "opacity,visibility,transform",
        }
      );
    }, scope);

    return () => context.revert();
  }, []);

  return (
    <div ref={scope} data-tes-motion-scope>
      {children}
    </div>
  );
}
