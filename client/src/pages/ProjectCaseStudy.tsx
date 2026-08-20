import { EvidenceCard, EvidenceHero, type FeaturedEvidenceProject } from "@/components/EvidencePrimitives";
import QuoteForm from "@/components/QuoteForm";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { selectDrawingFabricationPair, type PublicProjectEvidence } from "@/lib/projectEvidence";
import { trpc } from "@/lib/trpc";
import { ArrowLeft, ArrowUpRight, Boxes, ChevronRight, FileStack, Loader2 } from "lucide-react";
import { lazy, Suspense, useState } from "react";
import { Link, useRoute } from "wouter";

const StructuralModelViewer = lazy(() => import("@/components/StructuralModelViewer"));

export default function ProjectCaseStudy() {
  const [, params] = useRoute("/projects/:slug");
  const slug = params?.slug || "";
  const projectQuery = trpc.catalogue.projectBySlug.useQuery({ slug }, { enabled: Boolean(slug) });
  const [activeEvidenceIndex, setActiveEvidenceIndex] = useState(0);
  const project = projectQuery.data;

  if (projectQuery.isLoading) {
    return <ProjectLoading />;
  }

  if (!project) {
    return (
      <div className="tes-site"><SiteHeader /><main className="container grid min-h-[70vh] place-items-center py-20"><div className="tes-tech-card max-w-xl p-8"><p className="tes-eyebrow">Project unavailable</p><h1 className="tes-display mt-4 text-4xl font-semibold text-[var(--tes-paper)]">This project record is not published.</h1><Link className="tes-button-primary mt-7" href="/">Return to TES <ArrowLeft className="size-4" aria-hidden="true" /></Link></div></main><SiteFooter /></div>
    );
  }

  const evidence = project.evidence;
  const comparisonEvidence = selectDrawingFabricationPair(evidence as PublicProjectEvidence[]);
  const hasDrawingFabricationPair = comparisonEvidence.length === 2 && comparisonEvidence.some(asset => asset.role === "process");
  const activeEvidence = evidence[activeEvidenceIndex] || evidence[0];
  const featuredProject: FeaturedEvidenceProject = {
    slug: project.slug,
    title: project.title,
    market: project.market,
    projectType: project.projectType,
    evidenceSummary: project.evidenceSummary,
    webReadinessScore: project.webReadinessScore,
    featuredRank: project.featuredRank,
    hero: activeEvidence
      ? {
          storageUrl: activeEvidence.storageUrl,
          altText: activeEvidence.altText,
          caption: activeEvidence.caption,
          width: activeEvidence.width,
          height: activeEvidence.height,
        }
      : null,
  };

  return (
    <div className="tes-site">
      <SiteHeader />
      <main>
        <section className="border-b border-[var(--tes-line)]">
          <div className="container py-8 lg:py-12">
            <Link className="inline-flex items-center gap-2 text-[0.67rem] font-bold tracking-[0.12em] text-[var(--tes-ice)] transition-colors hover:text-[var(--tes-orange)]" href="/"><ArrowLeft className="size-3.5" aria-hidden="true" /> TES evidence index</Link>
            <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(22rem,0.88fr)] lg:items-end">
              <div>
                <p className="tes-eyebrow">Featured project / {project.market}</p>
                <h1 className="tes-display mt-5 max-w-3xl text-5xl font-semibold leading-[0.88] text-[var(--tes-paper)] sm:text-7xl">{project.title}</h1>
                <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--tes-ice)]">{project.evidenceSummary}</p>
                <dl className="mt-9 grid max-w-xl grid-cols-2 gap-px bg-[var(--tes-line)] sm:grid-cols-3">
                  <Metric label="MARKET" value={project.market} />
                  <Metric label="EVIDENCE" value={`${evidence.length} DERIVATIVES`} />
                  <Metric label="STATUS" value="PUBLISHED" />
                </dl>
              </div>
              <div className="tes-tech-card p-5">
                <p className="text-[0.64rem] font-bold tracking-[0.14em] text-[var(--tes-orange)]">PUBLIC EVIDENCE LIMIT</p>
                <p className="mt-3 text-sm leading-6 text-[var(--tes-ice)]">This project view uses reviewed public drawing derivatives only. Original PDF, DWG, DXF, IFC, and source archive files are not exposed.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="container grid gap-8 py-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(20rem,0.8fr)] lg:py-18">
          <EvidenceHero project={featuredProject} />
          <div className="flex flex-col justify-center">
            <p className="tes-eyebrow">Evidence navigator</p>
            <h2 className="tes-display mt-4 text-4xl font-semibold leading-[0.92] text-[var(--tes-paper)]">{evidence.length > 1 ? "Move between coordinated drawing views." : "Inspect this reviewed drawing derivative."}</h2>
            <p className="mt-5 text-sm leading-6 text-[var(--tes-ice)]">{evidence.length > 1 ? "These views are distinct technical outputs, not a claim of before-and-after project performance. Select a drawing to inspect its public derivative." : "This project currently has one reviewed public derivative. Source files and additional technical outputs remain private unless separately prepared and published."}</p>
            <div className="mt-7 divide-y divide-[var(--tes-line)] border-y border-[var(--tes-line)]">
              {evidence.map((asset, index) => (
                <button className={`flex w-full items-center justify-between gap-4 py-4 text-left transition-colors ${index === activeEvidenceIndex ? "text-[var(--tes-orange)]" : "text-[var(--tes-paper)] hover:text-[var(--tes-cyan)]"}`} type="button" onClick={() => setActiveEvidenceIndex(index)} key={asset.id} aria-pressed={index === activeEvidenceIndex}>
                  <span><span className="mr-3 text-[0.62rem] font-bold tracking-[0.12em] text-[var(--tes-ice)]">0{index + 1}</span><span className="font-['Space_Grotesk'] text-lg font-semibold tracking-[-0.04em]">{asset.role === "process" ? "Fabrication detail" : asset.role === "hero" ? "Isometric frame" : "Layout drawing"}</span></span>
                  <ChevronRight className="size-4" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </section>

        {hasDrawingFabricationPair ? (
          <section className="border-y border-[var(--tes-line)] bg-[var(--tes-paper)] py-12 text-[var(--tes-deep)] lg:py-18">
            <div className="container grid gap-8 lg:grid-cols-[0.74fr_1.26fr]">
              <div>
                <p className="tes-eyebrow !text-[var(--tes-deep)]">Drawing context / fabrication detail</p>
                <h2 className="tes-display mt-4 text-4xl font-semibold leading-[0.93]">One scope. Distinct production views.</h2>
                <p className="mt-5 max-w-md text-sm leading-6 text-[oklch(0.31_0.03_246)]">Compare the structural layout language with a fabrication-oriented member detail. Each panel is labeled by evidence role to keep the technical context accurate.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {comparisonEvidence.map((asset, index) => (
                  <article className="overflow-hidden border border-[oklch(0.25_0.025_246_/_0.18)] bg-white" key={asset.id}>
                    <div className="aspect-[1.24] overflow-hidden bg-white"><img className="size-full object-cover mix-blend-multiply" src={asset.storageUrl} alt={asset.altText} /></div>
                    <div className="p-4"><span className="text-[0.62rem] font-bold tracking-[0.12em] text-[var(--tes-cyan)]">{index === 0 ? "STRUCTURAL CONTEXT" : "FABRICATION DETAIL"}</span><p className="mt-2 text-sm font-semibold">{asset.caption}</p></div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ) : (
          <section className="border-y border-[var(--tes-line)] bg-[var(--tes-paper)] py-12 text-[var(--tes-deep)] lg:py-18">
            <div className="container grid gap-8 lg:grid-cols-[0.74fr_1.26fr]">
              <div>
                <p className="tes-eyebrow !text-[var(--tes-deep)]">Published evidence context</p>
                <h2 className="tes-display mt-4 text-4xl font-semibold leading-[0.93]">A focused public view of this scope.</h2>
                <p className="mt-5 max-w-md text-sm leading-6 text-[oklch(0.31_0.03_246)]">This record currently has {evidence.length} reviewed public derivative{evidence.length === 1 ? "" : "s"}. A fabrication comparison is not inferred until a separately reviewed fabrication-detail derivative is published.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {evidence.slice(0, 2).map(asset => (
                  <article className="overflow-hidden border border-[oklch(0.25_0.025_246_/_0.18)] bg-white" key={asset.id}>
                    <div className="aspect-[1.24] overflow-hidden bg-white"><img className="size-full object-cover mix-blend-multiply" src={asset.storageUrl} alt={asset.altText} /></div>
                    <div className="p-4"><span className="text-[0.62rem] font-bold tracking-[0.12em] text-[var(--tes-cyan)]">REVIEWED DERIVATIVE</span><p className="mt-2 text-sm font-semibold">{asset.caption}</p></div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="container py-12 lg:py-18">
          <div className="grid gap-7 lg:grid-cols-[0.78fr_1.22fr]">
            <div className="tes-tech-card p-7">
              <Boxes className="size-6 text-[var(--tes-orange)]" aria-hidden="true" />
              <p className="tes-eyebrow mt-9">Model delivery boundary</p>
              <h2 className="tes-display mt-4 text-3xl font-semibold leading-[0.94] text-[var(--tes-paper)]">{project.model ? "Inspect a stripped 3D derivative." : "Public 3D is intentionally held back."}</h2>
              <p className="mt-5 text-sm leading-6 text-[var(--tes-ice)]">{project.model ? "The interactive asset is a metadata-stripped GLB derivative with a reviewed drawing fallback. Raw IFC source geometry and model metadata are not delivered to the browser." : "The project archive includes model source evidence. A public viewer will use a separate optimized derivative with a poster fallback after geometry, metadata, and performance review."}</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {project.model ? <Suspense fallback={<EvidenceCard project={featuredProject} />}><StructuralModelViewer model={project.model} posterSrc={featuredProject.hero?.storageUrl} posterAlt={featuredProject.hero?.altText} /></Suspense> : <EvidenceCard project={featuredProject} />}
              <div className="border border-dashed border-[var(--tes-line)] p-6"><FileStack className="size-6 text-[var(--tes-cyan)]" aria-hidden="true" /><p className="mt-16 text-[0.64rem] font-bold tracking-[0.14em] text-[var(--tes-orange)]">DELIVERABLE CONTEXT</p><h3 className="mt-2 font-['Space_Grotesk'] text-2xl font-semibold tracking-[-0.05em] text-[var(--tes-paper)]">Detailing evidence with clear public boundaries.</h3><p className="mt-4 text-sm leading-6 text-[var(--tes-ice)]">Published images support capability understanding. They do not disclose source engineering files or assert unverified project outcomes.</p></div>
            </div>
          </div>
        </section>

        <section className="border-t border-[var(--tes-line)] bg-[oklch(0.205_0.024_246)]" id="quote">
          <div className="container grid gap-10 py-14 lg:grid-cols-[0.64fr_1.36fr] lg:py-20">
            <div><p className="tes-eyebrow">Secure project enquiry</p><h2 className="tes-display mt-4 text-4xl font-semibold leading-[0.92] text-[var(--tes-paper)]">Bring the scope. We will make the next step precise.</h2><p className="mt-5 text-sm leading-6 text-[var(--tes-ice)]">Share project details, delivery needs, and—if helpful—up to two private supporting files. Submission limits are enforced before storage.</p></div>
            <div className="tes-tech-card p-6 sm:p-8"><QuoteForm /></div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return <div className="bg-[var(--tes-paper)] p-3"><dt className="text-[0.56rem] font-bold tracking-[0.12em] text-[var(--tes-cyan)]">{label}</dt><dd className="mt-2 text-xs font-bold tracking-[0.08em] text-[var(--tes-deep)]">{value}</dd></div>;
}

function ProjectLoading() {
  return <div className="tes-site"><SiteHeader /><main className="container grid min-h-[70vh] place-items-center"><div className="flex items-center gap-3 text-sm text-[var(--tes-ice)]"><Loader2 className="size-5 animate-spin" aria-hidden="true" />Loading reviewed project evidence…</div></main><SiteFooter /></div>;
}
