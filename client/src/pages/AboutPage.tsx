import { ArrowUpRight, Globe2 } from "lucide-react";
import LeadershipCard from "@/components/LeadershipCard";
import { leadershipProfiles } from "@/content/leadership";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export default function AboutPage() {
  return (
    <div className="tes-site">
      <SiteHeader />
      <main>
        <section className="border-b border-[var(--tes-line)]">
          <div className="container grid gap-9 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:py-24">
            <div>
              <p className="tes-eyebrow">About TES</p>
              <h1 className="tes-display mt-4 text-5xl font-semibold leading-[0.9] text-[var(--tes-on-surface)] sm:text-7xl">
                Built for the decisions that make steelwork move.
              </h1>
            </div>
            <p className="self-end max-w-xl text-base leading-7 text-[var(--tes-muted)]">
              Top Engineering Solutions supports structural-steel project teams
              with coordinated modeling, detailing, drawings, and quantity
              information. The public site makes selected technical outputs easy
              to understand without exposing raw project files.
            </p>
          </div>
        </section>
        <section className="container grid gap-8 py-16 lg:grid-cols-[0.72fr_1.28fr] lg:py-24">
          <div>
            <p className="tes-eyebrow">Leadership</p>
            <h2 className="tes-display mt-4 text-4xl font-semibold leading-[0.93] text-[var(--tes-on-surface)] sm:text-5xl">
                A direct point of contact for every project conversation.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-6 text-[var(--tes-muted)]">
              TES presents verified leadership roles and supplied portraits only.
              Additional biographies, credentials, and professional links are
              added only when approved.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {leadershipProfiles.map(profile => (
              <LeadershipCard key={profile.name} {...profile} />
            ))}
          </div>
        </section>
        <section className="border-y border-[var(--tes-line)] bg-[var(--tes-surface-soft)] text-[var(--tes-deep)]">
          <div className="container grid gap-8 py-16 lg:grid-cols-[0.68fr_1.32fr] lg:py-20">
            <div>
              <Globe2
                className="size-6 text-[var(--tes-cyan)]"
                aria-hidden="true"
              />
              <p className="tes-eyebrow mt-8 !text-[var(--tes-deep)]">
                Markets
              </p>
              <h2 className="tes-display mt-4 text-4xl font-semibold leading-[0.93]">
                International support, held to one clear standard.
              </h2>
            </div>
            <div className="grid gap-px bg-[var(--tes-surface-technical)] sm:grid-cols-2">
              <Market label="USA" />
              <Market label="Australia" />
              <Market label="New Zealand" />
              <Market label="United Kingdom" />
            </div>
          </div>
        </section>
        <section className="container py-16 lg:py-24">
          <div className="tes-tech-card grid gap-8 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="tes-eyebrow">Work with TES</p>
              <h2 className="tes-display mt-4 max-w-2xl text-4xl font-semibold leading-[0.93] text-[var(--tes-on-surface)] sm:text-5xl">
                Start with the scope and the information your team already holds.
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

function Market({ label }: { label: string }) {
  return (
    <div className="bg-[var(--tes-surface-soft)] p-6 font-['Space_Grotesk'] text-2xl font-semibold tracking-[-0.04em]">
      {label}
    </div>
  );
}
