import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { trpc } from "@/lib/trpc";
import { ArrowLeft, ArrowUpRight, Check, FileStack, Loader2 } from "lucide-react";
import { Link, useRoute } from "wouter";

const serviceDetails: Record<string, { overline: string; deliverables: string[]; context: string }> = {
  "structural-steel-detailing": {
    overline: "Detail the steel system",
    deliverables: ["Coordinated structural steel detail", "Connection-detail context", "Erection and shop-drawing support", "Bill-of-material and member information"],
    context: "Use a clear drawing-led workflow to move steelwork intent toward coordination and fabrication outputs.",
  },
  "3d-modeling": {
    overline: "Coordinate in three dimensions",
    deliverables: ["3D steel-model deliverables", "Model-led spatial coordination", "Detailing-support geometry", "Reviewed visualization-ready evidence"],
    context: "Build structured steel-model context to support coordination, technical visualization, and detailing decisions.",
  },
  "quantity-takeoff-estimation": {
    overline: "Measure the scope",
    deliverables: ["Steel quantity takeoff", "BOQ and MTO support", "Material-list context", "Steel cost-estimation inputs"],
    context: "Translate drawing and model evidence into traceable quantity and estimating outputs for steelwork scopes.",
  },
  "shop-drawing-production": {
    overline: "Issue the production package",
    deliverables: ["Shop drawings", "Erection drawings", "Assembly and marking-plan context", "Revision-aware drawing packages"],
    context: "Prepare drawing packages intended to help fabrication and site coordination move forward with clear technical context.",
  },
  "ifc-bim-coordination": {
    overline: "Coordinate model evidence",
    deliverables: ["IFC/BIM coordination context", "Model-structure review", "Cross-discipline deliverable support", "Public 3D derivative readiness review"],
    context: "Use structured model evidence when available, while keeping source IFC and other raw engineering files private.",
  },
  "fabrication-ready-output": {
    overline: "Support downstream fabrication",
    deliverables: ["Parts and assembly context", "BOM and material-list support", "CNC or NC file readiness context", "Fabrication-detail evidence"],
    context: "Connect detailing outputs to the material, part, and drawing information required for downstream fabrication workflows.",
  },
};

export default function ServicePage() {
  const [, params] = useRoute("/services/:slug");
  const servicesQuery = trpc.catalogue.services.useQuery();
  const service = servicesQuery.data?.find(item => item.slug === params?.slug);
  const detail = service ? serviceDetails[service.slug] : undefined;

  if (servicesQuery.isLoading) return <Loading />;
  if (!service || !detail) return <Unavailable />;

  return (
    <div className="tes-site">
      <SiteHeader />
      <main>
        <section className="border-b border-[var(--tes-line)]">
          <div className="container py-9 lg:py-14">
            <Link className="inline-flex items-center gap-2 text-[0.67rem] font-bold tracking-[0.12em] text-[var(--tes-ice)] transition-colors hover:text-[var(--tes-orange)]" href="/"><ArrowLeft className="size-3.5" aria-hidden="true" /> TES capability system</Link>
            <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end">
              <div><p className="tes-eyebrow">{detail.overline}</p><h1 className="tes-display mt-5 max-w-4xl text-5xl font-semibold leading-[0.88] text-[var(--tes-paper)] sm:text-7xl">{service.name}</h1><p className="mt-6 max-w-2xl text-base leading-7 text-[var(--tes-ice)]">{service.summary}</p></div>
              <div className="tes-tech-card p-5"><p className="text-[0.62rem] font-bold tracking-[0.14em] text-[var(--tes-orange)]">EVIDENCE-LED BOUNDARY</p><p className="mt-3 text-sm leading-6 text-[var(--tes-ice)]">{detail.context}</p></div>
            </div>
          </div>
        </section>
        <section className="container grid gap-8 py-14 lg:grid-cols-[0.65fr_1.35fr] lg:py-20">
          <div><FileStack className="size-7 text-[var(--tes-orange)]" aria-hidden="true" /><p className="tes-eyebrow mt-9">Deliverable context</p><h2 className="tes-display mt-4 text-4xl font-semibold leading-[0.92] text-[var(--tes-paper)]">What this capability can include.</h2></div>
          <ul className="grid gap-px bg-[var(--tes-line)] sm:grid-cols-2">{detail.deliverables.map((item, index) => <li className="flex gap-4 bg-[var(--tes-ink)] p-6" key={item}><span className="text-[0.64rem] font-bold tracking-[0.12em] text-[var(--tes-orange)]">0{index + 1}</span><span className="font-['Space_Grotesk'] text-xl font-semibold tracking-[-0.045em] text-[var(--tes-paper)]">{item}</span></li>)}</ul>
        </section>
        <section className="border-y border-[var(--tes-line)] bg-[var(--tes-paper)] text-[var(--tes-deep)]"><div className="container grid gap-8 py-12 lg:grid-cols-[1fr_auto] lg:items-end lg:py-18"><div><p className="tes-eyebrow !text-[var(--tes-deep)]">Next step</p><h2 className="tes-display mt-4 max-w-3xl text-4xl font-semibold leading-[0.92]">Discuss the technical scope before selecting the deliverable path.</h2></div><Link className="tes-button-primary w-fit" href="/contact">Start a secure enquiry <ArrowUpRight className="size-4" aria-hidden="true" /></Link></div></section>
        <section className="container py-14"><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{servicesQuery.data?.filter(item => item.slug !== service.slug).map(item => <Link className="tes-tech-card p-6 transition-colors hover:border-[var(--tes-cyan)]" href={`/services/${item.slug}`} key={item.slug}><p className="text-[0.62rem] font-bold tracking-[0.12em] text-[var(--tes-orange)]">RELATED CAPABILITY</p><h3 className="mt-5 font-['Space_Grotesk'] text-2xl font-semibold tracking-[-0.05em] text-[var(--tes-paper)]">{item.name}</h3><p className="mt-3 text-sm leading-6 text-[var(--tes-ice)]">{item.summary}</p></Link>)}</div></section>
      </main>
      <SiteFooter />
    </div>
  );
}

function Loading() { return <div className="tes-site"><SiteHeader /><main className="container grid min-h-[70vh] place-items-center"><div className="flex gap-3 text-sm text-[var(--tes-ice)]"><Loader2 className="size-5 animate-spin" aria-hidden="true" />Loading capability…</div></main><SiteFooter /></div>; }
function Unavailable() { return <div className="tes-site"><SiteHeader /><main className="container grid min-h-[70vh] place-items-center"><div className="tes-tech-card max-w-xl p-8"><h1 className="tes-display text-4xl font-semibold text-[var(--tes-paper)]">This capability is not published.</h1><Link className="tes-button-primary mt-6" href="/">Return to TES <ArrowLeft className="size-4" aria-hidden="true" /></Link></div></main><SiteFooter /></div>; }
