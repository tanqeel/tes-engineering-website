import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useTheme } from "@/contexts/ThemeContext";
import { Menu, Moon, MoveUpRight, Sun } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import BrandMark from "./BrandMark";

const navigation = [
  { id: "home", label: "Home", route: "/" },
  { id: "services", label: "Services", route: "/services" },
  { id: "projects", label: "Projects", route: "/projects" },
  { id: "process", label: "Our Process", route: "/process" },
  { id: "reviews", label: "Client Reviews", route: "/reviews" },
  { id: "about", label: "About TES", route: "/about" },
  { id: "contact", label: "Contact", route: "/contact" },
] as const;

type NavigationId = (typeof navigation)[number]["id"];

function ThemeSelector() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          aria-label={`Color theme: ${isDark ? "Dark Mode" : "Light Mode"}. Open theme selector.`}
          className="grid size-11 place-items-center border border-[var(--tes-header-line)] bg-[var(--tes-header-control)] text-[var(--tes-header-foreground)] transition-colors hover:border-[var(--tes-orange)] hover:text-[var(--tes-orange)]"
          type="button"
        >
          {isDark ? (
            <Moon className="size-[1.05rem]" aria-hidden="true" />
          ) : (
            <Sun className="size-[1.1rem]" aria-hidden="true" />
          )}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-52 border-[var(--tes-line)] bg-[var(--tes-overlay)] p-1.5 text-[var(--tes-on-surface)] shadow-[0_1rem_2.5rem_oklch(0.02_0.01_247_/_0.28)]"
        sideOffset={10}
      >
        <DropdownMenuLabel className="px-2.5 pb-2 pt-1 text-[0.62rem] font-bold tracking-[0.13em] text-[var(--tes-muted)] uppercase">
          Color theme
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-[var(--tes-line)]" />
        <DropdownMenuRadioGroup
          onValueChange={value =>
            setTheme?.(value === "light" ? "light" : "dark")
          }
          value={theme}
        >
          <DropdownMenuRadioItem
            className="min-h-11 cursor-pointer gap-2.5 rounded-sm px-3 text-sm font-semibold text-[var(--tes-on-surface)] focus:bg-[var(--tes-surface-raised)] focus:text-[var(--tes-on-surface)]"
            value="dark"
          >
            <Moon className="size-4 text-[var(--tes-cyan)]" aria-hidden="true" />
            <span className="flex-1">Dark Mode</span>
            <span className="text-[0.58rem] font-bold tracking-[0.12em] text-[var(--tes-muted)] uppercase">
              Default
            </span>
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem
            className="min-h-11 cursor-pointer gap-2.5 rounded-sm px-3 text-sm font-semibold text-[var(--tes-on-surface)] focus:bg-[var(--tes-surface-raised)] focus:text-[var(--tes-on-surface)]"
            value="light"
          >
            <Sun className="size-4 text-[var(--tes-orange)]" aria-hidden="true" />
            <span className="flex-1">Light Mode</span>
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function SiteHeader() {
  const { theme } = useTheme();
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
      setActiveId("home");
      return;
    }

    const matched = navigation.find(
      item => item.route !== "/" && location.startsWith(item.route)
    );
    setActiveId(matched?.id ?? null);
  }, [location]);

  const handleHomeNavigation = (
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    if (
      location !== "/" ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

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

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--tes-header-line)] bg-[var(--tes-header)] text-[var(--tes-header-foreground)] backdrop-blur-xl">
      <div className="container flex min-h-[4.75rem] items-center justify-between gap-5 sm:min-h-20">
        <a
          className="group inline-flex items-center gap-3"
          href="/"
          aria-label="Top Engineering Solutions home"
        >
          <BrandMark tone="dark" priority />
        </a>

        <nav
          className="relative hidden items-center gap-5 pb-2 pt-2 xl:flex"
          aria-label="Primary navigation"
          onMouseLeave={() => setHoveredId(null)}
          ref={navRef}
        >
          {navigation.map(item => (
            <Link
              className="text-xs font-semibold tracking-[0.08em] text-[var(--tes-header-muted)] transition-colors hover:text-[var(--tes-header-foreground)]"
              href={item.route}
              key={item.id}
              onBlur={() => {
                window.requestAnimationFrame(() => {
                  if (!navRef.current?.contains(document.activeElement)) {
                    setFocusedId(null);
                  }
                });
              }}
              onFocus={() => setFocusedId(item.id)}
              onMouseEnter={() => setHoveredId(item.id)}
              onClick={item.id === "home" ? handleHomeNavigation : undefined}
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

        <div className="hidden min-[360px]:block md:hidden">
          <ThemeSelector />
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeSelector />
          <Link
            className="tes-button-primary min-h-11 px-3.5 text-[0.65rem]"
            href="/contact"
          >
            Request a quote{" "}
            <MoveUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <button
              className="grid size-11 place-items-center border border-[var(--tes-header-line)] bg-[var(--tes-header-control)] text-[var(--tes-header-foreground)] lg:hidden"
              type="button"
            >
              <Menu className="size-5" aria-hidden="true" />
              <span className="sr-only">Open navigation menu</span>
            </button>
          </SheetTrigger>
          <SheetContent
            className="w-[min(25rem,88vw)] border-[var(--tes-line)] bg-[var(--tes-overlay)] p-0 text-[var(--tes-on-surface)]"
            side="right"
          >
            <SheetHeader className="border-b border-[var(--tes-line)] px-6 py-6">
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <BrandMark tone={theme === "light" ? "dark" : "light"} />
              <div className="mt-5 max-[359px]:block min-[360px]:hidden">
                <ThemeSelector />
              </div>
            </SheetHeader>
            <nav
              className="flex flex-col px-6 py-6"
              aria-label="Mobile navigation"
            >
              {navigation.map((item, index) => (
                <SheetClose asChild key={item.id}>
                  <Link
                    className="flex items-center justify-between border-b border-[var(--tes-line)] py-5 font-['Space_Grotesk'] text-xl tracking-[-0.04em] text-[var(--tes-on-surface)]"
                    href={item.route}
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
