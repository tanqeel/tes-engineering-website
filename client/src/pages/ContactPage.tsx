import { ListChecks, MessageSquareText, ShieldCheck } from "lucide-react";
import QuoteForm from "@/components/QuoteForm";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

const preparation = [
  [
    "01",
    "Project context",
    "Share the type of steelwork scope and the key project context that will help TES understand the enquiry.",
  ],
  [
    "02",
    "Required service",
    "Select the current technical need, such as design support, modeling, drawings, fabrication data, takeoff, or estimation support.",
  ],
  [
    "03",
    "Delivery context",
    "Use the project message to explain relevant size, milestones, deliverables, and your preferred next step.",
  ],
] as const;

export default function ContactPage() {
  return (
    <div className="tes-site">
      <SiteHeader />
      <main>
        <section className="border-b border-[var(--tes-line)]">
          <div className="container grid gap-9 py-16 lg:grid-cols-[0.82fr_1.18fr] lg:py-24">
            <div>
              <p className="tes-eyebrow">Request a quote</p>
              <h1 className="tes-display mt-4 text-5xl font-semibold leading-[0.9] text-[var(--tes-on-surface)] sm:text-7xl">
                Bring the scope into focus.
              </h1>
            </div>
            <p className="self-end max-w-xl text-base leading-7 text-[var(--tes-muted)]">
              Start with the project requirements, required service, and
              delivery context. TES keeps the conversation direct, focused, and
              private.
            </p>
          </div>
        </section>
        <section className="container grid gap-10 py-16 lg:grid-cols-[0.62fr_1.38fr] lg:py-20">
          <div>
            <p className="tes-eyebrow">Prepare the brief</p>
            <h2 className="tes-display mt-4 text-4xl font-semibold leading-[0.92] text-[var(--tes-on-surface)]">
              Practical input makes a better technical conversation.
            </h2>
            <div className="mt-8 space-y-5">
              {preparation.map(([number, title, description]) => (
                <article
                  className="border-t border-[var(--tes-line)] pt-5"
                  key={title}
                >
                  <span className="text-[0.62rem] font-bold tracking-[0.12em] text-[var(--tes-orange)]">
                    {number}
                  </span>
                  <h3 className="mt-3 font-['Space_Grotesk'] text-xl font-semibold tracking-[-0.04em] text-[var(--tes-on-surface)]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--tes-muted)]">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
          <div className="tes-tech-card p-6 sm:p-8">
            <QuoteForm />
          </div>
        </section>
        <section className="border-y border-[var(--tes-line)] bg-[var(--tes-surface-soft)] text-[var(--tes-deep)]">
          <div className="container grid gap-px bg-[var(--tes-surface-technical)] sm:grid-cols-3">
            <InfoCard
              icon={
                <ListChecks
                  className="size-6 text-[var(--tes-cyan)]"
                  aria-hidden="true"
                />
              }
              title="Structured intake"
              body="The form collects only the project and delivery details needed to understand the enquiry."
            />
            <InfoCard
              icon={
                <MessageSquareText
                  className="size-6 text-[var(--tes-cyan)]"
                  aria-hidden="true"
                />
              }
              title="Message-only enquiry"
              body="Share the project context in one clear message. TES does not request document uploads through this public form."
            />
            <InfoCard
              icon={
                <ShieldCheck
                  className="size-6 text-[var(--tes-cyan)]"
                  aria-hidden="true"
                />
              }
              title="Clear public boundary"
              body="No submitted personal detail or enquiry content is published through the TES project field."
            />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function InfoCard({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <article className="bg-[var(--tes-surface-soft)] p-6 sm:p-8">
      {icon}
      <h2 className="mt-10 font-['Space_Grotesk'] text-2xl font-semibold tracking-[-0.045em]">
        {title}
      </h2>
      <p className="mt-4 text-sm leading-6 text-[oklch(0.31_0.03_246)]">
        {body}
      </p>
    </article>
  );
}
