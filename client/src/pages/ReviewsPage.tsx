import { ArrowUpRight, Quote } from "lucide-react";
import { approvedReviews } from "@/content/reviews";
import ReviewQuote from "@/components/ReviewQuote";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export default function ReviewsPage() {
  const [featuredReview, ...additionalReviews] = approvedReviews;

  return (
    <div className="tes-site">
      <SiteHeader />
      <main>
        <section className="border-b border-[var(--tes-line)]">
          <div className="container grid gap-9 py-16 lg:grid-cols-[0.82fr_1.18fr] lg:py-24">
            <div>
              <p className="tes-eyebrow">Client reviews</p>
              <h1 className="tes-display mt-4 text-5xl font-semibold leading-[0.9] text-[var(--tes-on-surface)] sm:text-7xl">
                What clients value in the work.
              </h1>
            </div>
            <p className="self-end max-w-xl text-base leading-7 text-[var(--tes-muted)]">
              Feedback supplied for publication by TES clients, presented with
              the services each person describes. Individual project details and
              outcomes are not attributed unless they are approved for release.
            </p>
          </div>
        </section>
        <section className="container py-16 lg:py-24">
          {featuredReview && (
            <article className="tes-tech-card border-l-2 border-l-[var(--tes-orange)] p-7 sm:p-10">
              <p className="text-[0.62rem] font-bold tracking-[0.14em] text-[var(--tes-orange)]">
                SELECTED CLIENT PERSPECTIVE
              </p>
              <Quote
                className="mt-10 size-7 text-[var(--tes-orange)]"
                aria-hidden="true"
              />
              <ReviewQuote
                review={featuredReview}
                quoteClassName="mt-8 max-w-4xl font-['Space_Grotesk'] text-2xl font-medium leading-[1.22] tracking-[-0.04em] text-[var(--tes-on-surface)] sm:text-3xl"
                attributionClassName="mt-9 border-t border-[var(--tes-line)] pt-5 font-semibold text-[var(--tes-on-surface)]"
                metadataClassName="mt-1 block text-[0.62rem] font-bold tracking-[0.12em] text-[var(--tes-cyan)]"
                servicesClassName="mt-4 text-sm font-normal leading-6 text-[var(--tes-muted)]"
                includeServices
              />
            </article>
          )}
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {additionalReviews.map(review => (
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
                Share the scope and delivery requirements.
              </h2>
            </div>
            <a className="tes-button-primary w-fit" href="/contact">
              Request a quote{" "}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
