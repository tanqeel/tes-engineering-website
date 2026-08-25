import {
  ArrowUpRight,
  Boxes,
  FileText,
  Layers3,
  ListChecks,
} from "lucide-react";
import React from "react";
import IllustrativeStructuralSequence from "@/components/IllustrativeStructuralSequence";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import VideoModule from "@/components/VideoModule";
import WorkflowRail from "@/components/WorkflowRail";

const sequence = [
  [
    "01",
    "Inputs",
    "Project information is reviewed against the agreed service scope and next decision.",
  ],
  [
    "02",
    "2D context",
    "Approved layouts, reference drawings, or project inputs establish a clear spatial and technical baseline.",
  ],
  [
    "03",
    "3D coordination",
    "Structural members and relationships are inspected through model-led context where the project supports it.",
  ],
  [
    "04",
    "Detail and drawings",
    "Relevant shop, assembly, fabrication, or layout output is prepared for the agreed deliverable path.",
  ],
  [
    "05",
    "Quantity and delivery",
    "Material and quantity information is organized when takeoff or estimation forms part of the commission.",
  ],
] as const;

export default function ProcessPage() {
  return (
    <div className="tes-site">
      <SiteHeader />
      <main>
        <section className="border-b border-[var(--tes-line)]">
          <div className="container grid gap-9 py-16 lg:grid-cols-[0.82fr_1.18fr] lg:py-24">
            <div>
              <p className="tes-eyebrow">Our process</p>
              <h1 className="tes-display mt-4 text-5xl font-semibold leading-[0.9] text-[var(--tes-on-surface)] sm:text-7xl">
                A connected technical path, made clear.
              </h1>
            </div>
            <p className="self-end max-w-xl text-base leading-7 text-[var(--tes-muted)]">
              TES work moves through a clear progression from project inputs and
              model context to the detailing and outputs a project team has
              agreed to receive.
            </p>
          </div>
        </section>
        <section className="container py-16 lg:py-24">
          <WorkflowRail />
        </section>
        <section className="border-y border-[var(--tes-line)] bg-[var(--tes-surface-soft)] text-[var(--tes-deep)]">
          <div className="container py-16 lg:py-24">
            <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
              <div>
                <p className="tes-eyebrow !text-[var(--tes-deep)]">
                  Engineering visualization
                </p>
                <h2 className="tes-display mt-4 text-4xl font-semibold leading-[0.93] sm:text-5xl">
                  2D, 3D, and extensible 4D context, held in one view.
                </h2>
                <p className="mt-6 max-w-md text-sm leading-6 text-[oklch(0.31_0.03_246)]">
                  The visualization system scales from selected drawing views to
                  interactive public models and stepwise assembly sequences.
                  Each experience retains labels and static alternatives.
                </p>
              </div>
              <div className="grid gap-px bg-[var(--tes-surface-technical)] sm:grid-cols-2 lg:grid-cols-5">
                {sequence.map(([number, title, body], index) => (
                  <article className="bg-[var(--tes-surface-soft)] p-5" key={title}>
                    {index === 1 ? (
                      <FileText
                        className="size-5 text-[var(--tes-cyan)]"
                        aria-hidden="true"
                      />
                    ) : index === 2 ? (
                      <Boxes
                        className="size-5 text-[var(--tes-cyan)]"
                        aria-hidden="true"
                      />
                    ) : index === 3 ? (
                      <Layers3
                        className="size-5 text-[var(--tes-cyan)]"
                        aria-hidden="true"
                      />
                    ) : (
                      <ListChecks
                        className="size-5 text-[var(--tes-cyan)]"
                        aria-hidden="true"
                      />
                    )}
                    <p className="mt-10 text-[0.62rem] font-bold tracking-[0.14em] text-[var(--tes-orange)]">
                      {number}
                    </p>
                    <h3 className="mt-3 font-['Space_Grotesk'] text-xl font-semibold tracking-[-0.04em]">
                      {title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-[oklch(0.31_0.03_246)]">
                      {body}
                    </p>
                  </article>
                ))}
              </div>
            </div>
            <IllustrativeStructuralSequence />
          </div>
        </section>
        <section className="border-b border-[var(--tes-line)] bg-[var(--tes-surface)]">
          <div className="container py-16 lg:py-24">
            <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
              <div>
                <p className="tes-eyebrow">TES demonstrations</p>
                <h2 className="tes-display mt-4 max-w-md text-4xl font-semibold leading-[0.93] text-[var(--tes-on-surface)] sm:text-5xl">
                  See the delivery path as one connected whole.
                </h2>
                <p className="mt-5 max-w-md text-sm leading-6 text-[var(--tes-muted)]">
                  Three complete demonstrations show how TES frames scope,
                  develops technical context, and prepares information for the
                  next project step.
                </p>
              </div>
              <p className="max-w-2xl text-sm leading-6 text-[var(--tes-muted)]">
                Use the built-in player controls to start audio, pause, seek,
                adjust playback, or open fullscreen. These demonstrations
                explain the TES delivery approach; project dossiers remain the
                place for controlled project-specific evidence.
              </p>
            </div>
            <div className="mt-10 grid gap-6 xl:grid-cols-3">
              <VideoModule
                variant="complete"
                title="From inputs to issued outputs"
                caption="A complete overview of design inputs, coordination, drawing and quantity context, quality review, and connection information."
                videoSrc="/manus-storage/tes-capability-overview_5921ff2b.mp4"
                posterSrc="/manus-storage/demo-1-contact-sheet_1fd3b8c1.jpg"
                durationLabel="4 min 52 sec"
              />
              <VideoModule
                variant="complete"
                title="A connected project workflow"
                caption="A complete walkthrough of requirements, project inputs, drawings and takeoffs, review cycles, and final project delivery."
                videoSrc="/manus-storage/tes-process-walkthrough_ac940676.mp4"
                posterSrc="/manus-storage/demo-2-contact-sheet_b2678e7d.jpg"
                durationLabel="6 min 29 sec"
              />
              <VideoModule
                variant="complete"
                title="Documentation to delivery context"
                caption="A complete overview of precision documentation, schedules, material information, and packaged technical deliverables."
                videoSrc="/manus-storage/tes-output-delivery-overview_efaeb5cc.mp4"
                posterSrc="/manus-storage/demo-3-contact-sheet_0e371376.jpg"
                durationLabel="1 min 11 sec"
              />
            </div>
          </div>
        </section>
        <section className="container py-16 lg:py-24">
          <div className="tes-tech-card grid gap-8 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="tes-eyebrow">Discuss a project</p>
              <h2 className="tes-display mt-4 max-w-2xl text-4xl font-semibold leading-[0.93] text-[var(--tes-on-surface)] sm:text-5xl">
                The clearest starting point is the real project brief.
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
