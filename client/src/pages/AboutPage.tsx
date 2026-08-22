import { ArrowUpRight, Globe2 } from "lucide-react";
import LeadershipCard from "@/components/LeadershipCard";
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
              <h1 className="tes-display mt-4 text-5xl font-semibold leading-[0.9] text-[var(--tes-paper)] sm:text-7xl">
                Built for the technical decisions behind steelwork.
              </h1>
            </div>
            <p className="self-end max-w-xl text-base leading-7 text-[var(--tes-ice)]">
              Top Engineering Solutions supports structural-steel project teams
              with coordinated modeling, detailing, drawings, and quantity
              information. The public site focuses on the technical outputs TES
              can show safely and clearly.
            </p>
          </div>
        </section>
        <section className="container grid gap-8 py-16 lg:grid-cols-[0.72fr_1.28fr] lg:py-24">
          <div>
            <p className="tes-eyebrow">Leadership</p>
            <h2 className="tes-display mt-4 text-4xl font-semibold leading-[0.93] text-[var(--tes-paper)] sm:text-5xl">
              A direct point of contact for project conversations.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-6 text-[var(--tes-ice)]">
              TES currently presents verified leadership roles and supplied
              portraits only. Additional biographies, credentials, and
              professional links will be added only when approved.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <LeadershipCard
              name="Engr. Muhammad Imran"
              role="CEO"
              imageUrl="/manus-storage/muhammad-imran_3d79dd2d.webp"
              imageAlt="Engr. Muhammad Imran, CEO of Top Engineering Solutions"
              focusText="Clear conversations that help project teams move from engineering questions to coordinated next steps."
            />
            <LeadershipCard
              name="Engr. Aqeel Arif"
              role="Director"
              imageUrl="/manus-storage/aqeel-arif_d3023106.webp"
              imageAlt="Engr. Aqeel Arif, Director of Top Engineering Solutions"
              focusText="Practical coordination, precise information, and a responsive working relationship for every project conversation."
            />
          </div>
        </section>
        <section className="border-y border-[var(--tes-line)] bg-[var(--tes-paper)] text-[var(--tes-deep)]">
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
                International project support.
              </h2>
            </div>
            <div className="grid gap-px bg-[oklch(0.25_0.025_246_/_0.16)] sm:grid-cols-2">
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
              <h2 className="tes-display mt-4 max-w-2xl text-4xl font-semibold leading-[0.93] text-[var(--tes-paper)] sm:text-5xl">
                Start with the scope and the information your team already has.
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

function Market({ label }: { label: string }) {
  return (
    <div className="bg-[var(--tes-paper)] p-6 font-['Space_Grotesk'] text-2xl font-semibold tracking-[-0.04em]">
      {label}
    </div>
  );
}
