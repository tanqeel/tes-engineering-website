import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { EvidenceCard, EvidenceHero, EvidenceProcessBlock, type FeaturedEvidenceProject } from "@/components/EvidencePrimitives";
import { trpc } from "@/lib/trpc";
import { ArrowDownRight, ArrowUpRight, FileCheck2, MoveUpRight } from "lucide-react";

export default function Home() {
  const featuredProjects = trpc.catalogue.featuredProjects.useQuery();
  const services = trpc.catalogue.services.useQuery();
  const heroProject = featuredProjects.data?.[0] as FeaturedEvidenceProject | undefined;

  return (
    <div className="tes-site">
      <SiteHeader />
      <main>
        <section className="relative isolate overflow-hidden border-b border-[var(--tes-line)]">
          <div className="tes-grid-surface absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="container relative grid min-h-[calc(100svh-4.55rem)] items-end gap-10 py-14 lg:grid-cols-[minmax(0,1.02fr)_minmax(25rem,0.98fr)] lg:py-18">
            <div className="relative z-10 max-w-3xl pb-3 lg:pb-11">
              <p className="tes-eyebrow">Steel systems, made legible</p>
              <h1 className="tes-display mt-6 max-w-3xl text-[clamp(3.3rem,8.1vw,7.25rem)] font-semibold leading-[0.87] text-[var(--tes-paper)]">Clarity carries through.</h1>
              <p className="mt-8 max-w-xl text-base leading-7 text-[var(--tes-ice)] sm:text-lg">TES brings structural steel detailing, 3D modelling, shop-drawing production, takeoffs, and fabrication-ready outputs into one disciplined delivery system.</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a className="tes-button-primary" href="#evidence">Explore evidence <ArrowDownRight className="size-4" aria-hidden="true" /></a>
                <a className="tes-button-secondary" href="/contact">Start a project brief <ArrowUpRight className="size-4" aria-hidden="true" /></a>
              </div>
              <div className="mt-14 grid max-w-lg grid-cols-3 border-t border-[var(--tes-line)] pt-5 text-[0.63rem] font-bold tracking-[0.12em] text-[var(--tes-ice)]">
                <span>DETAIL</span><span>COORDINATE</span><span>DELIVER</span>
              </div>
            </div>

            <EvidenceHero project={heroProject} loading={featuredProjects.isLoading} />
          </div>
        </section>

        <section className="border-b border-[var(--tes-line)] bg-[var(--tes-paper)] text-[var(--tes-deep)]" id="services">
          <div className="container grid gap-8 py-14 lg:grid-cols-[0.75fr_1.25fr] lg:py-20">
            <div>
              <p className="tes-eyebrow !text-[var(--tes-deep)]">Capability system</p>
              <h2 className="tes-display mt-4 max-w-sm text-4xl font-semibold leading-[0.93] sm:text-5xl">The work is technical. The path should be clear.</h2>
            </div>
            <div className="grid sm:grid-cols-2">
              {(services.data || Array.from({ length: 6 })).map((service, index) => (
                <article className="group border-l border-t border-[oklch(0.25_0.025_246_/_0.16)] p-5 first:border-t sm:nth-[n+3]:border-t-0" key={typeof service === "object" ? service.slug : index}>
                  <span className="text-[0.63rem] font-bold tracking-[0.14em] text-[var(--tes-cyan)]">0{index + 1}</span>
                  <h3 className="mt-8 font-['Space_Grotesk'] text-xl font-semibold tracking-[-0.045em]">{typeof service === "object" ? service.name : "Loading capability"}</h3>
                  <p className="mt-3 text-sm leading-6 text-[oklch(0.31_0.03_246)]">{typeof service === "object" ? service.summary : "Verified service content is loading from the TES catalogue."}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="container py-14 lg:py-20" id="evidence">
          <div className="grid gap-7 lg:grid-cols-[0.72fr_1.28fr]">
            <div className="tes-tech-card p-6 sm:p-8">
              <FileCheck2 className="size-6 text-[var(--tes-orange)]" aria-hidden="true" />
              <p className="tes-eyebrow mt-9">Evidence, not decoration</p>
              <h2 className="tes-display mt-4 text-4xl font-semibold leading-[0.93] text-[var(--tes-paper)]">Every public asset has a controlled path.</h2>
              <p className="mt-6 text-sm leading-6 text-[var(--tes-ice)]">TES project evidence is selected, cropped, redacted, optimized, and connected to a reviewed project record before it appears here. Raw engineering files stay private.</p>
            </div>
            <div className="grid gap-px bg-[var(--tes-line)] sm:grid-cols-3">
              {[
                ["01", "Source", "Archive evidence remains private and traceable."],
                ["02", "Derivative", "Only reviewed visual derivatives are prepared for public use."],
                ["03", "Context", "Each asset supports a real capability or project story."],
              ].map(([number, title, body]) => (
                <EvidenceProcessBlock key={title} number={number} title={title} body={body} />
              ))}
            </div>
          </div>
          <div className="mt-7 border-t border-[var(--tes-line)] pt-7 sm:mt-10 sm:pt-10">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="tes-eyebrow">Featured evidence register</p>
                <h3 className="tes-display mt-3 text-3xl font-semibold leading-[0.95] text-[var(--tes-paper)]">Selected drawings, connected to real scopes.</h3>
              </div>
              <span className="text-[0.63rem] font-bold tracking-[0.12em] text-[var(--tes-ice)]">{featuredProjects.data?.length || 0} PUBLISHED PROJECT RECORDS</span>
            </div>
            <div className="grid gap-5 lg:grid-cols-3">
              {featuredProjects.data ? (
                featuredProjects.data.map(project => <EvidenceCard key={project.slug} project={project as FeaturedEvidenceProject} projectHref={`/projects/${project.slug}`} />)
              ) : (
                Array.from({ length: 3 }, (_, index) => <EvidenceCard key={index} loading />)
              )}
            </div>
          </div>
        </section>

        <section className="border-t border-[var(--tes-line)] bg-[oklch(0.205_0.024_246)]" id="method">
          <div className="container grid gap-8 py-14 lg:grid-cols-[1fr_auto] lg:items-end lg:py-20">
            <div>
              <p className="tes-eyebrow">Engineering delivery, ordered</p>
              <h2 className="tes-display mt-4 max-w-3xl text-4xl font-semibold leading-[0.93] text-[var(--tes-paper)] sm:text-6xl">A sharper route from brief to buildable output.</h2>
            </div>
            <a className="tes-button-secondary w-fit" href="/contact">Discuss a project scope <MoveUpRight className="size-4" aria-hidden="true" /></a>
          </div>
        </section>

        <section className="container py-16 lg:py-24" id="quote">
          <div className="tes-tech-card grid gap-7 p-6 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="tes-eyebrow">Project enquiry</p>
              <h2 className="tes-display mt-4 max-w-2xl text-4xl font-semibold leading-[0.94] text-[var(--tes-paper)] sm:text-5xl">Bring the scope. We will make the next step precise.</h2>
              <p className="mt-5 max-w-xl text-sm leading-6 text-[var(--tes-ice)]">The secure enquiry path accepts project details and optional private supporting files without placing those files in the public project library.</p>
            </div>
            <a className="tes-button-primary w-fit" href="/contact">Prepare enquiry <ArrowUpRight className="size-4" aria-hidden="true" /></a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
