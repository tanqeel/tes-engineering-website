import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu, MoveUpRight } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import BrandMark from "./BrandMark";

const navigation = [
  { id: "services", label: "Services", routePrefix: "/services" },
  { id: "projects", label: "Projects", routePrefix: "/projects" },
  { id: "process", label: "Our Process", routePrefix: "/process" },
  { id: "reviews", label: "Client Reviews", routePrefix: "/reviews" },
  { id: "about", label: "About TES", routePrefix: "/about" },
  { id: "contact", label: "Contact", routePrefix: "/contact" },
] as const;

type NavigationId = (typeof navigation)[number]["id"];

export default function SiteHeader() {
  const [location] = useLocation();
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Partial<Record<NavigationId, HTMLAnchorElement>>>({});
  const [activeId, setActiveId] = useState<NavigationId | null>(null);
  const [hoveredId, setHoveredId] = useState<NavigationId | null>(null);
  const [focusedId, setFocusedId] = useState<NavigationId | null>(null);
  const [indicator, setIndicator] = useState({
    left: 0,
    visible: false,
    width: 0,
  });
  const displayId = hoveredId ?? focusedId ?? activeId;

  useEffect(() => {
    if (location === "/") {
      setActiveId(null);
      return;
    }

    const matched = navigation.find(item =>
      location.startsWith(item.routePrefix)
    );
    setActiveId(matched?.id ?? null);
  }, [location]);

  useEffect(() => {
    if (location !== "/" || typeof window === "undefined") return;

    const sections = navigation
      .map(item => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      entries => {
        if (window.scrollY < window.innerHeight * 0.35) {
          setActiveId(null);
          return;
        }

        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(visible[0].target.id as NavigationId);
        }
      },
      { rootMargin: "-32% 0px -54% 0px", threshold: [0.08, 0.28, 0.56] }
    );

    const resetIndicatorInHero = () => {
      if (window.scrollY < window.innerHeight * 0.35) {
        setActiveId(null);
      }
    };

    sections.forEach(section => observer.observe(section));
    window.addEventListener("scroll", resetIndicatorInHero, { passive: true });
    resetIndicatorInHero();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", resetIndicatorInHero);
    };
  }, [location]);

  useEffect(() => {
    const updateIndicator = () => {
      const node = displayId ? linkRefs.current[displayId] : null;
      if (!node || !navRef.current) {
        setIndicator(current => ({ ...current, visible: false }));
        return;
      }

      const navBounds = navRef.current.getBoundingClientRect();
      const linkBounds = node.getBoundingClientRect();
      setIndicator({
        left: linkBounds.left - navBounds.left,
        visible: true,
        width: linkBounds.width,
      });
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [displayId]);

  const handleSectionNavigation = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: NavigationId
  ) => {
    if (location !== "/") return;

    event.preventDefault();
    setActiveId(id);
    window.history.replaceState(null, "", `/#${id}`);
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[oklch(0.18_0.02_246_/_0.14)] bg-[oklch(0.955_0.01_88_/_0.96)] text-[var(--tes-deep)] backdrop-blur-xl">
      <div className="container flex min-h-[4.75rem] items-center justify-between gap-5 sm:min-h-20">
        <Link
          className="group inline-flex items-center gap-3"
          href="/"
          aria-label="Top Engineering Solutions home"
        >
          <BrandMark tone="dark" priority />
        </Link>

        <nav
          className="relative hidden items-center gap-5 pb-2 pt-2 xl:flex"
          aria-label="Primary navigation"
          onMouseLeave={() => setHoveredId(null)}
          ref={navRef}
        >
          {navigation.map(item => (
            <Link
              className="text-xs font-semibold tracking-[0.08em] text-[oklch(0.31_0.035_226)] transition-colors hover:text-[var(--tes-deep)]"
              href={`/#${item.id}`}
              key={item.id}
              onBlur={() => {
                window.requestAnimationFrame(() => {
                  if (!navRef.current?.contains(document.activeElement)) {
                    setFocusedId(null);
                  }
                });
              }}
              onClick={event => handleSectionNavigation(event, item.id)}
              onFocus={() => setFocusedId(item.id)}
              onMouseEnter={() => setHoveredId(item.id)}
              ref={node => {
                linkRefs.current[item.id] = node ?? undefined;
              }}
            >
              {item.label}
            </Link>
          ))}
          <span
            aria-hidden="true"
            className="tes-nav-indicator"
            style={{
              opacity: indicator.visible ? 1 : 0,
              transform: `translateX(${indicator.left}px)`,
              width: `${indicator.width}px`,
            }}
          />
        </nav>

        <Link
          className="tes-button-primary hidden min-h-10 px-3.5 text-[0.65rem] md:inline-flex"
          href="/contact"
        >
          Request a quote{" "}
          <MoveUpRight className="size-3.5" aria-hidden="true" />
        </Link>

        <Sheet>
          <SheetTrigger asChild>
            <button
              className="grid size-10 place-items-center border border-[oklch(0.18_0.02_246_/_0.2)] text-[var(--tes-deep)] lg:hidden"
              type="button"
            >
              <Menu className="size-5" aria-hidden="true" />
              <span className="sr-only">Open navigation menu</span>
            </button>
          </SheetTrigger>
          <SheetContent
            className="w-[min(25rem,88vw)] border-[var(--tes-line)] bg-[var(--tes-deep)] p-0"
            side="right"
          >
            <SheetHeader className="border-b border-[var(--tes-line)] px-6 py-6">
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <BrandMark tone="light" />
            </SheetHeader>
            <nav
              className="flex flex-col px-6 py-6"
              aria-label="Mobile navigation"
            >
              {navigation.map((item, index) => (
                <SheetClose asChild key={item.id}>
                  <Link
                    className="flex items-center justify-between border-b border-[var(--tes-line)] py-5 font-['Space_Grotesk'] text-xl tracking-[-0.04em] text-[var(--tes-paper)]"
                    href={`/#${item.id}`}
                    onClick={event => handleSectionNavigation(event, item.id)}
                  >
                    <span>{item.label}</span>
                    <span className="text-xs tracking-[0.14em] text-[var(--tes-orange)]">
                      0{index + 1}
                    </span>
                  </Link>
                </SheetClose>
              ))}
            </nav>
            <div className="mt-auto p-6">
              <SheetClose asChild>
                <Link className="tes-button-primary w-full" href="/contact">
                  Request a quote{" "}
                  <MoveUpRight className="size-4" aria-hidden="true" />
                </Link>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
