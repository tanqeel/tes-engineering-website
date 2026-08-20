import QuoteForm from "@/components/QuoteForm";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export default function ContactPage() {
  return (
    <div className="tes-site"><SiteHeader /><main><section className="border-b border-[var(--tes-line)]"><div className="container py-14 lg:py-20"><p className="tes-eyebrow">Secure project enquiry</p><h1 className="tes-display mt-5 max-w-4xl text-5xl font-semibold leading-[0.88] text-[var(--tes-paper)] sm:text-7xl">A focused brief is the right place to start.</h1><p className="mt-6 max-w-2xl text-base leading-7 text-[var(--tes-ice)]">Share the structural scope, service need, and delivery context. Optional supporting files remain private and are never placed in the public project library.</p></div></section><section className="container grid gap-10 py-14 lg:grid-cols-[0.62fr_1.38fr] lg:py-20"><div><p className="tes-eyebrow">Before you submit</p><h2 className="tes-display mt-4 text-4xl font-semibold leading-[0.92] text-[var(--tes-paper)]">Keep the brief practical.</h2><p className="mt-5 text-sm leading-6 text-[var(--tes-ice)]">Include project type, scope, intended service, size, and timeline where known. The form applies attachment limits before private storage.</p></div><div className="tes-tech-card p-6 sm:p-8"><QuoteForm /></div></section></main><SiteFooter /></div>
  );
}
