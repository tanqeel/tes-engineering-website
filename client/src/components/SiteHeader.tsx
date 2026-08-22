import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu, MoveUpRight } from "lucide-react";
import React from "react";
import { Link } from "wouter";
import BrandMark from "./BrandMark";

const navigation = [
  { label: "Services", href: "/services/structural-steel-detailing" },
  { label: "Projects", href: "/projects" },
  { label: "Our Process", href: "/process" },
  { label: "About TES", href: "/about" },
  { label: "Client Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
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
          className="hidden items-center gap-5 xl:flex"
          aria-label="Primary navigation"
        >
          {navigation.map(item => (
            <Link
              className="text-xs font-semibold tracking-[0.08em] text-[oklch(0.31_0.035_226)] transition-colors hover:text-[var(--tes-deep)]"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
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
                <SheetClose asChild key={item.href}>
                  <Link
                    className="flex items-center justify-between border-b border-[var(--tes-line)] py-5 font-['Space_Grotesk'] text-xl tracking-[-0.04em] text-[var(--tes-paper)]"
                    href={item.href}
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
