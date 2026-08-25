import React from "react";
import BrandMark from "./BrandMark";

export default function SiteFooter() {
  return (
    <footer className="tes-site-footer border-t border-[var(--tes-line)] bg-[var(--tes-surface-raised)]">
      <div className="container grid gap-10 py-10 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <BrandMark />
          <p className="mt-5 max-w-md text-sm leading-6 text-[var(--tes-muted)]">
            Structural steel design, coordinated modeling and detailing,
            fabrication drawings, and trade takeoffs for project teams worldwide.
          </p>
        </div>
        <div className="text-left sm:text-right">
          <p className="text-[0.64rem] font-bold tracking-[0.14em] text-[var(--tes-orange)]">
            PROJECT ENQUIRIES
          </p>
          <a
            className="mt-2 inline-block text-sm font-semibold text-[var(--tes-on-surface)] transition-colors hover:text-[var(--tes-orange)]"
            href="/contact"
          >
            Start a secure project discussion
          </a>
        </div>
      </div>
      <div className="border-t border-[var(--tes-line)]">
        <div className="container flex flex-col gap-2 py-4 text-[0.65rem] font-semibold tracking-[0.1em] text-[var(--tes-muted)] sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} TOP ENGINEERING SOLUTIONS</span>
          <span className="flex flex-wrap gap-x-4 gap-y-2">
            <a className="hover:text-[var(--tes-orange)]" href="/projects">
              PROJECTS
            </a>
            <a className="hover:text-[var(--tes-orange)]" href="/privacy">
              PRIVACY
            </a>
            <a className="hover:text-[var(--tes-orange)]" href="/accessibility">
              ACCESSIBILITY
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
