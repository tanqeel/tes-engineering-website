import { ArrowUpRight, Quote } from "lucide-react";
import { approvedReviews } from "@/content/reviews";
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
              <h1 className="tes-display mt-4 text-5xl font-semibold leading-[0.9] text-[var(--tes-paper)] sm:text-7xl">
                What clients value in the work.
              </h1>
            </div>
            <p className="self-end max-w-xl text-base leading-7 text-[var(--tes-ice)]">
              These approved reviews describe the TES service experience. They
              are presented independently from individual project identity and
              are not used to imply a specific project outcome.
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
                <blockquote className="mt-9 font-['Space_Grotesk'] text-xl font-medium leading-[1.3] tracking-[-0.035em] text-[var(--tes-paper)]">
                  “{review.quote}”
                </blockquote>
                <div className="mt-8 border-t border-[var(--tes-line)] pt-5">
                  <p className="font-semibold text-[var(--tes-paper)]">
                    {review.name}
                  </p>
                  <p className="mt-1 text-[0.62rem] font-bold tracking-[0.12em] text-[var(--tes-cyan)]">
                    {[review.descriptor, review.location]
                      .filter(Boolean)
                      .join(" · ")
                      .toUpperCase()}
                  </p>
                  <p className="mt-4 text-sm leading-6 text-[var(--tes-ice)]">
                    {review.services.join(" · ")}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="border-t border-[var(--tes-line)] bg-[oklch(0.205_0.024_246)]">
          <div className="container grid gap-8 py-16 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="tes-eyebrow">Start a project discussion</p>
              <h2 className="tes-display mt-4 max-w-2xl text-4xl font-semibold leading-[0.93] text-[var(--tes-paper)] sm:text-5xl">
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
