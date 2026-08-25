import { ArrowUpRight, Quote } from "lucide-react";
import { approvedReviews } from "@/content/reviews";
import ReviewQuote from "@/components/ReviewQuote";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export default function ReviewsPage() {
  return (
    <div className="tes-site">
      <SiteHeader />
      <main>
        <section className="border-b border-[var(--tes-line)]">
          <div className="container grid gap-9 py-16 lg:grid-cols-[0.82fr_1.18fr] lg:py-24">
            <div>
              <p className="tes-eyebrow">Client reviews</p>
              <h1 className="tes-display mt-4 text-5xl font-semibold leading-[0.9] text-[var(--tes-on-surface)] sm:text-7xl">
                What clients value in a clear technical path.
              </h1>
            </div>
            <p className="self-end max-w-xl text-base leading-7 text-[var(--tes-muted)]">
              These approved reviews describe the TES service experience. They
              remain independent from individual project identity and do not
              imply a specific project outcome.
            </p>
          </div>
        </section>
        <section className="container py-16 lg:py-24">
          <div className="grid gap-5 lg:grid-cols-2">
            {approvedReviews.map(review => (
              <article className="tes-tech-card p-6 sm:p-8" key={review.id}>
                <Quote
                  className="size-6 text-[var(--tes-orange)]"
                  aria-hidden="true"
                />
                <ReviewQuote
                  review={review}
                  quoteClassName="mt-9 font-['Space_Grotesk'] text-xl font-medium leading-[1.3] tracking-[-0.035em] text-[var(--tes-on-surface)]"
                  attributionClassName="mt-8 border-t border-[var(--tes-line)] pt-5 font-semibold text-[var(--tes-on-surface)]"
                  metadataClassName="mt-1 block text-[0.62rem] font-bold tracking-[0.12em] text-[var(--tes-cyan)]"
                  servicesClassName="mt-4 text-sm font-normal leading-6 text-[var(--tes-muted)]"
                  includeServices
                />
              </article>
            ))}
          </div>
        </section>
        <section className="border-t border-[var(--tes-line)] bg-[var(--tes-surface-raised)]">
          <div className="container grid gap-8 py-16 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="tes-eyebrow">Start a project discussion</p>
              <h2 className="tes-display mt-4 max-w-2xl text-4xl font-semibold leading-[0.93] text-[var(--tes-on-surface)] sm:text-5xl">
                Share the scope, priorities, and delivery requirements.
              </h2>
            </div>
            <a className="tes-button-primary w-fit" href="/contact">
              Start a project{" "}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
