import { Layers3 } from "lucide-react";
import React from "react";
import SectionIntro from "@/components/SectionIntro";
import ServiceIndexVisualCard from "@/components/ServiceIndexVisualCard";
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
                Steelwork support, from coordinated scope to fabrication data.
              </h1>
            </div>
            <div className="tes-tech-card p-5">
              <Layers3
                className="size-6 text-[var(--tes-muted)]"
                aria-hidden="true"
              />
              <p className="mt-8 text-sm leading-6 text-[var(--tes-muted)]">
                Explore each service for its delivery focus, typical outputs,
                confirmed tools, and relevant public project context.
              </p>
            </div>
          </div>
        </section>

        <section className="container py-14 lg:py-20">
          <SectionIntro
            eyebrow="Capabilities"
            title="Choose a technical delivery path."
            description="Each service has a dedicated page with the relevant deliverables, process, tools, and controlled project context."
          />
          <div className="tes-mobile-service-grid mt-10 grid gap-px bg-[var(--tes-line)] lg:grid-cols-2">
            {services.map(([slug, detail], index) => (
              <ServiceIndexVisualCard
                detail={detail}
                index={index}
                key={slug}
                slug={slug}
              />
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
