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
    "Project inputs",
    "Drawings, specifications, models, existing records, and required services establish the working starting point.",
  ],
  [
    "02",
    "Model and detailing",
    "Modeling, member coordination, connection work, and technical detailing are used where the commission requires them.",
  ],
  [
    "03",
    "Drawing production",
    "Shop, assembly, fabrication, general arrangement, erection, and as-built drawings are prepared only when they form part of the scope.",
  ],
  [
    "04",
    "Quantity information",
    "Takeoffs, BOQs, BOMs, MTOs, and material lists are prepared where the project needs quantity or material information.",
  ],
  [
    "05",
    "Fabrication support",
    "Fabrication data, CNC outputs, issue packages, and record updates are prepared when they are included in the agreed deliverables.",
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
                From project brief to issue-ready steelwork information.
              </h1>
            </div>
            <p className="self-end max-w-xl text-base leading-7 text-[var(--tes-muted)]">
              TES supports fabricators, contractors, engineers, estimators, and
              project teams with the drawings, models, quantities, material
              information, and fabrication support that their scope requires.
            </p>
          </div>
        </section>
        <section className="container py-16 lg:py-24">
          <div className="grid gap-7 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
            <div>
              <p className="tes-eyebrow">How work progresses</p>
              <h2 className="tes-display mt-4 max-w-md text-4xl font-semibold leading-[0.93] text-[var(--tes-on-surface)] sm:text-5xl">
                A core delivery loop, adjusted to the scope.
              </h2>
            </div>
            <p className="max-w-2xl text-sm leading-6 text-[var(--tes-muted)]">
              Every commission begins by establishing what information is
              available and what needs to be issued. The work then develops,
              moves through review and revisions where required, and finishes
              with the deliverables agreed for that project.
            </p>
          </div>
          <div className="mt-10">
            <WorkflowRail />
          </div>
        </section>
        <section className="border-y border-[var(--tes-line)] bg-[var(--tes-surface-soft)] text-[var(--tes-deep)]">
          <div className="container py-16 lg:py-24">
            <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
              <div>
                <p className="tes-eyebrow !text-[var(--tes-deep)]">
                  Scope-specific technical work
                </p>
                <h2 className="tes-display mt-4 text-4xl font-semibold leading-[0.93] sm:text-5xl">
                  Choose the modules the project actually needs.
                </h2>
                <p className="mt-6 max-w-md text-sm leading-6 text-[oklch(0.31_0.03_246)]">
                  Not every project needs every TES service. The work is shaped
                  around the required technical information, review points, and
                  agreed deliverables rather than a fixed product sequence.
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
                <p className="tes-eyebrow">See the work in context</p>
                <h2 className="tes-display mt-4 max-w-md text-4xl font-semibold leading-[0.93] text-[var(--tes-on-surface)] sm:text-5xl">
                  See how steelwork information moves from inputs to issue.
                </h2>
                <p className="mt-5 max-w-md text-sm leading-6 text-[var(--tes-muted)]">
                  These demonstrations show how project inputs, coordination,
                  drawings, quantity information, review, and issue work can
                  come together across a steelwork commission.
                </p>
              </div>
              <p className="max-w-2xl text-sm leading-6 text-[var(--tes-muted)]">
                Use the built-in player controls to start audio, pause, seek,
                adjust playback, or open fullscreen. These demonstrations
                explain TES working methods. Project pages show the selected
                public outputs available for individual commissions.
              </p>
            </div>
            <div className="mt-10 grid gap-6 xl:grid-cols-3">
              <VideoModule
                variant="complete"
                title="From inputs to issued outputs"
                caption="An overview of project inputs, coordination, drawing and quantity work, review, and connection information."
                videoSrc="/manus-storage/tes-capability-overview_5921ff2b.mp4"
                posterSrc="/manus-storage/demo-1-contact-sheet_1fd3b8c1.jpg"
                durationLabel="4 min 52 sec"
              />
              <VideoModule
                variant="complete"
                title="A practical project workflow"
                caption="A walkthrough of requirements, project inputs, drawings and takeoffs, review cycles, and agreed deliverables."
                videoSrc="/manus-storage/tes-process-walkthrough_ac940676.mp4"
                posterSrc="/manus-storage/demo-2-contact-sheet_b2678e7d.jpg"
                durationLabel="6 min 29 sec"
              />
              <VideoModule
                variant="complete"
                title="Documentation to agreed deliverables"
                caption="An overview of precision documentation, schedules, material information, and issued technical deliverables."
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
                Bring the project brief into focus.
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-6 text-[var(--tes-muted)]">
                Share the project type, required service, intended deliverables,
                and target issue timing so the scope can be discussed clearly.
              </p>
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
