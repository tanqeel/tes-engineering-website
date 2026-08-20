export default function SiteFooter() {
  return (
    <footer className="border-t border-[var(--tes-line)] bg-[var(--tes-deep)]">
      <div className="container grid gap-10 py-10 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p className="font-['Space_Grotesk'] text-xl font-semibold tracking-[-0.05em] text-[var(--tes-paper)]">Top Engineering Solutions</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-[var(--tes-ice)]">Evidence-led structural steel detailing, model coordination, shop-drawing production, and fabrication-ready output.</p>
        </div>
        <div className="text-left sm:text-right">
          <p className="text-[0.64rem] font-bold tracking-[0.14em] text-[var(--tes-orange)]">PROJECT ENQUIRIES</p>
          <a className="mt-2 inline-block text-sm font-semibold text-[var(--tes-paper)] transition-colors hover:text-[var(--tes-orange)]" href="#quote">Start a secure project brief</a>
        </div>
      </div>
      <div className="border-t border-[var(--tes-line)]">
        <div className="container flex flex-col gap-2 py-4 text-[0.65rem] font-semibold tracking-[0.1em] text-[var(--tes-ice)] sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} TOP ENGINEERING SOLUTIONS</span>
          <span>PROJECT EVIDENCE IS PUBLISHED AS REVIEWED DERIVATIVES</span>
        </div>
      </div>
    </footer>
  );
}
