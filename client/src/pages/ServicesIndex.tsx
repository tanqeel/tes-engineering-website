import { ArrowUpRight, Layers3 } from "lucide-react";
import React from "react";
import { Link } from "wouter";
import SectionIntro from "@/components/SectionIntro";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { serviceDetails } from "./ServicePage";

const services = Object.entries(serviceDetails);

export default function ServicesIndex() {
  return (
    <div className="tes-site">
      <SiteHeader />
      <main>
        <section className="border-b border-[var(--tes-line)]">
          <div className="container grid gap-9 py-14 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end lg:py-20">
            <div>
              <p className="tes-eyebrow">TES services</p>
              <h1 className="tes-display mt-5 max-w-4xl text-5xl font-semibold leading-[0.88] text-[var(--tes-on-surface)] sm:text-7xl">
                Steelwork support, from clear scope to fabrication-ready data.
              </h1>
            </div>
            <div className="tes-tech-card p-5">
              <Layers3
                className="size-6 text-[var(--tes-muted)]"
                aria-hidden="true"
              />
              <p className="mt-8 text-sm leading-6 text-[var(--tes-muted)]">
                Explore each service through its delivery focus, typical outputs,
                confirmed tools, and relevant public project context.
              </p>
            </div>
          </div>
        </section>

        <section className="container py-14 lg:py-20">
          <SectionIntro
            eyebrow="Capabilities"
            title="Choose the technical path that fits the scope."
            description="Each service has a dedicated page with its relevant deliverables, process, tools, and controlled project context."
          />
          <div className="mt-10 grid gap-px bg-[var(--tes-line)] lg:grid-cols-2">
            {services.map(([slug, detail], index) => (
              <Link
                className="tes-mobile-motion-card group bg-[var(--tes-surface)] p-6 transition-colors hover:bg-[var(--tes-surface-raised)] sm:p-8"
                href={`/services/${slug}`}
                key={slug}
              >
                <div className="flex items-start justify-between gap-5">
                  <span className="text-[0.64rem] font-bold tracking-[0.14em] text-[var(--tes-orange)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <ArrowUpRight
                    className="size-5 text-[var(--tes-muted)] transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-12 text-[0.64rem] font-bold tracking-[0.13em] text-[var(--tes-muted)]">
                  {detail.overline}
                </p>
                <h2 className="mt-3 font-['Space_Grotesk'] text-3xl font-semibold leading-[0.95] tracking-[-0.05em] text-[var(--tes-on-surface)] sm:text-4xl">
                  {detail.name}
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-6 text-[var(--tes-muted)]">
                  {detail.summary}
                </p>
                <span className="mt-8 inline-flex text-[0.64rem] font-bold tracking-[0.14em] text-[var(--tes-on-surface)]">
                  Explore the service
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
