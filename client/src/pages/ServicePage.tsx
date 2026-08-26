import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  FileStack,
  Loader2,
  MonitorCog,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useRoute } from "wouter";
import { approvedReviews } from "@/content/reviews";
import ProjectCard from "@/components/ProjectCard";
import ReviewQuote from "@/components/ReviewQuote";
import SectionIntro from "@/components/SectionIntro";
import ServiceCapabilityVisual from "@/components/ServiceCapabilityVisual";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import {
  loadPublicProjectLibrary,
  type PublicLibraryProject,
} from "@/lib/publicProjectLibrary";

// eslint-disable-next-line react-refresh/only-export-components
export const serviceDetails: Record<
  string,
  {
    name: string;
    overline: string;
    summary: string;
    bestFor: string;
    inputs: string;
    scopeNote: string;
    deliverables: string[];
    process: string[];
    software: string[];
    reviewId: string;
  }
> = {
  "structural-steel-detailing": {
    name: "Structural Steel Design",
    overline: "Define the steel system",
    summary:
      "Structural steel design support shaped around coordinated system information and agreed technical outputs for the next project decision.",
    bestFor:
      "Project teams that need coordinated steel-system information before downstream detailing or drawing issue.",
    inputs:
      "Available design information, member requirements, connection considerations, required outputs, and review contacts.",
    scopeNote:
      "The agreed design-support work, review route, and required outputs are defined for the commission.",
    deliverables: [
      "Structural steel design support",
      "Coordinated member and system information",
      "Design-support drawing outputs",
      "Connection coordination context",
    ],
    process: [
      "Review project inputs",
      "Define the structural steel scope",
      "Coordinate system and connection requirements",
      "Issue agreed technical outputs",
    ],
    software: ["Autodesk Advance Steel", "AutoCAD", "Tekla", "Revit"],
    reviewId: "review-06",
  },
  "3d-modeling": {
    name: "3D Steel Modeling & Detailing",
    overline: "Coordinate in three dimensions",
    summary:
      "Model-led steel coordination and detailing to help project teams inspect spatial relationships, structural members, and technical decisions before downstream outputs.",
    bestFor:
      "Teams that need to inspect member relationships and steelwork coordination before drawings, quantities, or fabrication information are prepared.",
    inputs:
      "Reference drawings, available model information, member requirements, coordination questions, and required views.",
    scopeNote:
      "Model extent, coordination questions, and required views are set against the agreed project inputs.",
    deliverables: [
      "3D steel models",
      "Model-led detailing coordination",
      "Coordinated member geometry",
      "Model-based technical views",
    ],
    process: [
      "Review project inputs",
      "Build model context",
      "Coordinate members and relationships",
      "Prepare agreed visual or technical outputs",
    ],
    software: ["Autodesk Advance Steel", "Tekla", "Revit", "AutoCAD"],
    reviewId: "review-04",
  },
  "shop-drawing-production": {
    name: "Steel Detailing & Shop Drawings",
    overline: "Issue the production package",
    summary:
      "Steel detailing and drawing outputs organized around clear technical communication, approved revisions, and the information fabrication and site teams need to work from.",
    bestFor:
      "Fabricators and project teams that need clear production and erection drawing information for the agreed steelwork scope.",
    inputs:
      "Available reference drawings, current revision information, assembly and part requirements, and issue requirements.",
    scopeNote:
      "The drawing package, review stages, revision handling, and issue format are agreed before issue.",
    deliverables: [
      "Steel detailing",
      "Shop drawings and erection drawings",
      "Connection detailing",
      "As-built drawing support",
    ],
    process: [
      "Confirm drawing scope",
      "Develop assembly and part context",
      "Prepare drawings for review",
      "Issue agreed drawing package",
    ],
    software: ["Autodesk Advance Steel", "AutoCAD", "Bluebeam", "Excel"],
    reviewId: "review-01",
  },
  "quantity-takeoff-estimation": {
    name: "Quantity Takeoff, BOQ & Material Estimation",
    overline: "Measure the scope",
    summary:
      "Quantity takeoff and material-estimation support that organizes drawing and model information into structured quantities and material intelligence for steelwork scopes.",
    bestFor:
      "Estimators, fabricators, and project teams that need measured steelwork quantities or organized material information.",
    inputs:
      "Relevant drawings or model information, measurement scope, material breakdown requirements, and required list format.",
    scopeNote:
      "Quantities, material categories, and list structure are limited to the agreed measurement scope.",
    deliverables: [
      "Steel quantity takeoff",
      "BOQ, MTO and BOM support",
      "Material lists and material estimation",
      "Full trade takeoff information",
    ],
    process: [
      "Review relevant documents",
      "Organize quantity information",
      "Prepare BOQ and material information",
      "Deliver agreed quantity outputs",
    ],
    software: ["Bluebeam", "Excel", "Autodesk Advance Steel"],
    reviewId: "review-08",
  },
  "ifc-bim-coordination": {
    name: "Steel Cost Estimation & Procurement Support",
    overline: "Plan steelwork cost and supply",
    summary:
      "Steel cost-estimation and procurement support that brings quantity, material, and scope information into a clear decision-making context.",
    bestFor:
      "Teams preparing cost-estimation, material review, or procurement-support information for a defined steelwork scope.",
    inputs:
      "Quantity records, material information, scope limits, procurement questions, and the required decision format.",
    scopeNote:
      "The output supports the agreed estimation or procurement workflow and its defined information needs.",
    deliverables: [
      "Steel cost-estimation support",
      "Estimation support information",
      "Procurement-support context",
      "Material and scope review",
    ],
    process: [
      "Review quantity and scope inputs",
      "Organize cost and material context",
      "Prepare procurement-support outputs",
    ],
    software: ["Excel", "Bluebeam", "Autodesk Advance Steel"],
    reviewId: "review-08",
  },
  "fabrication-ready-output": {
    name: "Fabrication Data & CNC Outputs",
    overline: "Prepare fabrication data",
    summary:
      "Fabrication-ready data and approved material information organized to support downstream production planning and CNC-oriented workflows.",
    bestFor:
      "Fabrication teams that need agreed production data, material information, or CNC-oriented outputs after formats are confirmed.",
    inputs:
      "Approved fabrication reference information, part and assembly data, required formats, and production requirements.",
    scopeNote:
      "Data format, issue requirements, and production checks are set against the agreed fabrication scope.",
    deliverables: [
      "CNC and NC file support",
      "Fabrication-ready data",
      "Approved material and list outputs",
      "Parts and assembly information",
    ],
    process: [
      "Review fabrication scope",
      "Prepare approved production data",
      "Issue agreed fabrication outputs",
    ],
    software: ["Autodesk Advance Steel", "Tekla", "AutoCAD", "Excel"],
    reviewId: "review-01",
  },
  "connection-detailing": {
    name: "Connection Detailing",
    overline: "Resolve the joint information",
    summary:
      "Connection-detailing support organized around the members, plates, bolts, welds, and coordinated information that define how steel components come together.",
    bestFor:
      "Project teams that need coordinated connection information around members, plates, bolts, welds, and related views.",
    inputs:
      "Connection requirements, available member and plate information, coordination questions, review comments, and required views.",
    scopeNote:
      "The required connection views, review path, and level of detail are agreed for the scope.",
    deliverables: [
      "Connection-detailing information",
      "Member, plate, bolt, and weld context",
      "Coordinated connection views",
      "Technical review outputs",
    ],
    process: [
      "Review connection requirements",
      "Coordinate members and connection conditions",
      "Develop agreed detail information",
      "Issue the approved technical outputs",
    ],
    software: ["Tekla", "Autodesk Advance Steel", "AutoCAD", "Bluebeam"],
    reviewId: "review-01",
  },
  "general-arrangement-erection-drawings": {
    name: "General Arrangement & Erection Drawings",
    overline: "Clarify layout and sequence",
    summary:
      "General-arrangement and erection drawing support that communicates layout, assembly relationships, references, and agreed steelwork information for site coordination.",
    bestFor:
      "Fabrication and site teams that need layout, member references, assembly relationships, or erection information.",
    inputs:
      "Available layouts, member-reference information, erection requirements, current revisions, and issue needs.",
    scopeNote:
      "The drawing set includes the layout views and references agreed for the commission.",
    deliverables: [
      "General arrangement drawings",
      "Erection drawing information",
      "Layout and member-reference context",
      "Coordinated issue packages",
    ],
    process: [
      "Confirm layout and issue scope",
      "Organize erection and reference information",
      "Prepare drawings for review",
      "Issue agreed drawing outputs",
    ],
    software: ["AutoCAD", "Tekla", "Autodesk Advance Steel", "Bluebeam"],
    reviewId: "review-01",
  },
  "fabrication-drawings": {
    name: "Fabrication Drawings",
    overline: "Prepare the production information",
    summary:
      "Fabrication drawing support that organizes part, assembly, material, and connection context into clear outputs for production review.",
    bestFor:
      "Production teams that need part, assembly, material, and connection information for fabrication review.",
    inputs:
      "Fabrication scope, part and assembly requirements, available technical information, revisions, and issue format.",
    scopeNote:
      "Part, assembly, material, and connection references are prepared for the agreed production package.",
    deliverables: [
      "Fabrication drawing packages",
      "Part and assembly information",
      "Material and connection references",
      "Approved revision outputs",
    ],
    process: [
      "Review fabrication scope",
      "Develop part and assembly context",
      "Prepare drawings for technical review",
      "Issue the agreed production package",
    ],
    software: ["Autodesk Advance Steel", "Tekla", "AutoCAD", "Bluebeam"],
    reviewId: "review-01",
  },
  "as-built-drawings": {
    name: "As-Built Drawings",
    overline: "Document the agreed completed condition",
    summary:
      "As-built drawing support that updates agreed technical records to reflect supplied completed-condition information for steelwork documentation.",
    bestFor:
      "Teams updating technical records to reflect supplied completed-condition information for steelwork documentation.",
    inputs:
      "Marked-up records, supplied completed-condition information, agreed drawing changes, revision notes, and required issue format.",
    scopeNote:
      "Updates reflect the completed-condition information supplied for the agreed records.",
    deliverables: [
      "As-built drawing updates",
      "Revised technical records",
      "Completed-condition annotations",
      "Agreed issue documentation",
    ],
    process: [
      "Review supplied completed-condition information",
      "Coordinate agreed drawing changes",
      "Prepare updated records for review",
      "Issue agreed as-built outputs",
    ],
    software: ["AutoCAD", "Bluebeam", "Tekla", "Autodesk Advance Steel"],
    reviewId: "review-01",
  },
  "bom-material-lists": {
    name: "BOM & Material Lists",
    overline: "Organize the material information",
    summary:
      "Bill-of-material and material-list support that turns agreed drawing or model information into organized steelwork material records.",
    bestFor:
      "Teams that need a reviewable breakdown of steelwork materials, members, plates, and related list information.",
    inputs:
      "Relevant drawings or model information, required material grouping, list structure, and intended review use.",
    scopeNote:
      "Material grouping and list structure are prepared for the agreed records and review needs.",
    deliverables: [
      "Bill of materials",
      "Material lists",
      "Organized member and plate information",
      "Reviewable material records",
    ],
    process: [
      "Review the relevant technical information",
      "Organize material records",
      "Check the agreed list structure",
      "Deliver material outputs for review",
    ],
    software: ["Excel", "Bluebeam", "Tekla", "Autodesk Advance Steel"],
    reviewId: "review-08",
  },
  "full-trade-takeoffs": {
    name: "Full Trade Takeoffs",
    overline: "Measure the full trade scope",
    summary:
      "Full trade takeoff support that organizes agreed steelwork quantities into structured, reviewable information for estimating and scope decisions.",
    bestFor:
      "Teams that need organized steelwork quantities across a defined trade scope for estimating or scope review.",
    inputs:
      "Relevant drawings or model information, trade-scope definition, measurement requirements, and schedule format.",
    scopeNote:
      "Measurement rules, quantity categories, and schedule structure follow the agreed trade scope.",
    deliverables: [
      "Full trade takeoff information",
      "Structured quantity schedules",
      "Scope-led measurement records",
      "Reviewable estimation inputs",
    ],
    process: [
      "Review the relevant trade scope",
      "Measure agreed quantity information",
      "Organize takeoff schedules",
      "Deliver the agreed estimation inputs",
    ],
    software: ["Bluebeam", "Excel", "Autodesk Advance Steel"],
    reviewId: "review-08",
  },
};

function useProjects() {
  const [projects, setProjects] = useState<PublicLibraryProject[]>([]);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    void loadPublicProjectLibrary()
      .then(library => active && setProjects(library.projects))
      .catch(() => active && setFailed(true));
    return () => {
      active = false;
    };
  }, []);
  return { projects, loading: projects.length === 0 && !failed, failed };
}

export default function ServicePage() {
  const [, params] = useRoute("/services/:slug");
  const detail = serviceDetails[params?.slug || ""];
  const { projects, loading, failed } = useProjects();
  const relevantProjects = useMemo(
    () =>
      detail
        ? projects
            .filter(project =>
              project.serviceSlugs.includes(params?.slug || "")
            )
            .slice(0, 6)
        : [],
    [detail, params?.slug, projects]
  );
  const review = detail
    ? approvedReviews.find(item => item.id === detail.reviewId)
    : undefined;
  if (!detail) return <Unavailable />;
  return (
    <div className="tes-site">
      <SiteHeader />
      <main>
        <section className="border-b border-[var(--tes-line)]">
          <div className="container py-9 lg:py-14">
            <Link
              className="inline-flex items-center gap-2 text-[0.67rem] font-bold tracking-[0.12em] text-[var(--tes-muted)] transition-colors hover:text-[var(--tes-orange)]"
              href="/services"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" /> TES SERVICES
            </Link>
            <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end">
              <div>
                <p className="tes-eyebrow">{detail.overline}</p>
                <h1 className="tes-display mt-5 max-w-4xl text-5xl font-semibold leading-[0.88] text-[var(--tes-on-surface)] sm:text-7xl">
                  {detail.name}
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--tes-muted)]">
                  {detail.summary}
                </p>
              </div>
              <div className="tes-tech-card p-5">
                <p className="text-[0.62rem] font-bold tracking-[0.14em] text-[var(--tes-orange)]">
                  BEST FOR
                </p>
                <p className="mt-3 text-sm leading-6 text-[var(--tes-muted)]">
                  {detail.bestFor}
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="border-b border-[var(--tes-line)] bg-[var(--tes-surface-raised)]">
          <div className="container grid gap-px py-0 md:grid-cols-3 md:bg-[var(--tes-line)]">
            {[
              ["TES needs", detail.inputs],
              ["What TES produces", detail.deliverables.slice(0, 2).join(" and ")],
              ["Scope note", detail.scopeNote],
            ].map(([label, body]) => (
              <article className="bg-[var(--tes-surface-raised)] px-6 py-8" key={label}>
                <p className="text-[0.62rem] font-bold tracking-[0.14em] text-[var(--tes-orange)]">
                  {label}
                </p>
                <p className="mt-4 text-sm leading-6 text-[var(--tes-muted)]">
                  {body}
                </p>
              </article>
            ))}
          </div>
        </section>
        <section className="container grid gap-8 py-14 lg:grid-cols-[0.65fr_1.35fr] lg:py-20">
          <div>
            <FileStack
              className="size-7 text-[var(--tes-orange)]"
              aria-hidden="true"
            />
            <p className="tes-eyebrow mt-9">Main deliverables</p>
            <h2 className="tes-display mt-4 text-4xl font-semibold leading-[0.92] text-[var(--tes-on-surface)]">
              What this service can include.
            </h2>
          </div>
          <ul className="grid gap-px bg-[var(--tes-line)] sm:grid-cols-2">
            {detail.deliverables.map((item, index) => (
              <li className="flex gap-4 bg-[var(--tes-surface)] p-6" key={item}>
                <span className="text-[0.64rem] font-bold tracking-[0.12em] text-[var(--tes-orange)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-['Space_Grotesk'] text-xl font-semibold tracking-[-0.045em] text-[var(--tes-on-surface)]">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </section>
        <section className="border-y border-[var(--tes-line)] bg-[var(--tes-surface-soft)] text-[var(--tes-deep)]">
          <div className="container grid gap-8 py-14 lg:grid-cols-[0.76fr_1.24fr] lg:py-20">
            <div>
              <p className="tes-eyebrow !text-[var(--tes-deep)]">
                How this scope moves forward
              </p>
              <h2 className="tes-display mt-4 text-4xl font-semibold leading-[0.93]">
                Technical work shaped to the agreed service.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-6 text-[oklch(0.31_0.03_246)]">
                The exact steps depend on the service, available information,
                review needs, and the deliverables required by the project team.
              </p>
            </div>
            <div className="grid gap-px bg-[var(--tes-surface-technical)] sm:grid-cols-2">
              <div className="bg-[var(--tes-surface-soft)] p-6">
                <p className="text-[0.62rem] font-bold tracking-[0.14em] text-[var(--tes-cyan)]">
                  PROCESS
                </p>
                <ol className="mt-6 space-y-4">
                  {detail.process.map((item, index) => (
                    <li className="flex gap-3 text-sm leading-6" key={item}>
                      <span className="font-bold text-[var(--tes-orange)]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {item}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="bg-[var(--tes-surface-soft)] p-6">
                <MonitorCog
                  className="size-6 text-[var(--tes-cyan)]"
                  aria-hidden="true"
                />
                <p className="mt-10 text-[0.62rem] font-bold tracking-[0.14em] text-[var(--tes-cyan)]">
                  CONFIRMED SOFTWARE
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {detail.software.map(item => (
                    <span
                      className="border border-[oklch(0.25_0.025_246_/_0.18)] px-3 py-2 text-[0.64rem] font-bold tracking-[0.1em]"
                      key={item}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="container py-14 lg:py-20">
          <ServiceCapabilityVisual serviceSlug={params?.slug || ""} />
        </section>
        <section className="container py-14 lg:py-20">
          <SectionIntro
            eyebrow="Selected related projects"
            title="Project work related to this service."
            description="These selected public project records are associated with this service through their published service and output tags."
            action={
              <Link className="tes-button-secondary" href="/projects">
                Browse selected projects{" "}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            }
          />
          {loading ? (
            <div className="mt-10 flex min-h-48 items-center gap-3 text-sm text-[var(--tes-muted)]">
              <Loader2 className="size-5 animate-spin" aria-hidden="true" />
              Loading relevant projects…
            </div>
          ) : failed ? (
            <p className="mt-10 text-sm text-[var(--tes-muted)]">
              Project mapping is temporarily unavailable.
            </p>
          ) : (
            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {relevantProjects.map((project, index) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  priority={index < 2}
                />
              ))}
            </div>
          )}
        </section>
        {review && (
          <section className="border-y border-[var(--tes-line)] bg-[var(--tes-surface-raised)]">
            <div className="container grid gap-8 py-14 lg:grid-cols-[0.72fr_1.28fr] lg:py-20">
              <div>
                <p className="tes-eyebrow">Client perspective</p>
                <h2 className="tes-display mt-4 text-4xl font-semibold leading-[0.93] text-[var(--tes-on-surface)]">
                  Client experience, in their words.
                </h2>
                <Link
                  className="mt-7 inline-flex items-center gap-2 text-[0.66rem] font-bold tracking-[0.12em] text-[var(--tes-orange)]"
                  href="/reviews"
                >
                  Read all reviews{" "}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
              <ReviewQuote
                review={review}
                className="border-l-2 border-[var(--tes-orange)] pl-6"
                quoteClassName="font-['Space_Grotesk'] text-2xl font-medium leading-[1.26] tracking-[-0.04em] text-[var(--tes-on-surface)] sm:text-3xl"
                attributionClassName="mt-7 font-['DM_Sans'] text-sm font-semibold tracking-normal text-[var(--tes-muted)]"
                metadataClassName="ml-2 text-[0.63rem] font-bold tracking-[0.12em] text-[var(--tes-cyan)]"
              />
            </div>
          </section>
        )}
        <section className="border-t border-[var(--tes-line)] bg-[var(--tes-surface-soft)] text-[var(--tes-deep)]">
          <div className="container grid gap-8 py-14 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="tes-eyebrow !text-[var(--tes-deep)]">Next step</p>
              <h2 className="tes-display mt-4 max-w-3xl text-4xl font-semibold leading-[0.92]">
                Discuss the scope and required deliverables.
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-6 text-[oklch(0.31_0.03_246)]">
                Share the available project information, required service,
                revision status, and intended issue timing to begin the
                technical discussion.
              </p>
            </div>
            <a
              className="tes-button-primary w-fit"
              href={`/contact?service=${encodeURIComponent(detail.name)}`}
            >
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

function Unavailable() {
  return (
    <div className="tes-site">
      <SiteHeader />
      <main className="container grid min-h-[70vh] place-items-center">
        <div className="tes-tech-card max-w-xl p-8">
          <h1 className="tes-display text-4xl font-semibold text-[var(--tes-on-surface)]">
            This service is not published.
          </h1>
          <Link className="tes-button-primary mt-6" href="/">
            Return to TES <ArrowLeft className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
