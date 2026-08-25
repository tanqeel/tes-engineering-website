import {
  ArrowDownRight,
  ArrowUpRight,
  Boxes,
  ChevronRight,
  FileText,
  Layers3,
  Sparkles,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import EngineeringStoryMotion from "@/components/EngineeringStoryMotion";
import LeadershipCard from "@/components/LeadershipCard";
import ProjectCard from "@/components/ProjectCard";
import ReviewQuote from "@/components/ReviewQuote";
import SectionIntro from "@/components/SectionIntro";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import TesEntrance from "@/components/TesEntrance";
import WorkflowVisualSequence from "@/components/WorkflowVisualSequence";
import WorkflowRail from "@/components/WorkflowRail";
import { approvedReviews } from "@/content/reviews";
import { reviewPresentation } from "@/content/reviewPresentation";
import { leadershipProfiles } from "@/content/leadership";
import { illustrativeCoordinationVisual } from "@/content/illustrativeVisuals";
import { getCapabilityVisual } from "@/content/capabilityVisuals";
import {
  loadPublicProjectLibrary,
  type PublicLibraryProject,
} from "@/lib/publicProjectLibrary";
import { heroMedia } from "@/content/heroMedia";

const servicePillars = [
  {
    number: "01",
    title: "Structural Steel Design",
    body: "Clear structural-steel scope and coordinated design context for buildable project decisions.",
    href: "/services/structural-steel-detailing",
    visualSlug: "structural-steel-detailing",
  },
  {
    number: "02",
    title: "3D Steel Modeling & Detailing",
    body: "Model-led steel detailing that gives project teams a coordinated technical view before production output.",
    href: "/services/3d-modeling",
    visualSlug: "3d-modeling",
  },
  {
    number: "03",
    title: "Steel Detailing & Shop Drawings",
    body: "Drawing packages and fabrication context shaped around how steel information is used downstream.",
    href: "/services/shop-drawing-production",
    visualSlug: "shop-drawing-production",
  },
  {
    number: "04",
    title: "Fabrication Data & CNC Outputs",
    body: "Fabrication-ready data, CNC support, and approved material information organized for production workflows.",
    href: "/services/fabrication-ready-output",
    visualSlug: "fabrication-ready-output",
  },
  {
    number: "05",
    title: "Quantity Takeoff, BOQ & Material Estimation",
    body: "Material and quantity information to support structured steelwork takeoff, BOQ, MTO, and BOM workflows.",
    href: "/services/quantity-takeoff-estimation",
    visualSlug: "quantity-takeoff-estimation",
  },
  {
    number: "06",
    title: "Steel Cost Estimation & Procurement Support",
    body: "Cost, material, and procurement-support context for clear steelwork decision-making.",
    href: "/services/ifc-bim-coordination",
    visualSlug: "ifc-bim-coordination",
  },
  {
    number: "07",
    title: "Connection Detailing",
    body: "Connection information coordinated around members, plates, bolts, welds, and fabrication-ready technical decisions.",
    href: "/services/connection-detailing",
    visualSlug: "connection-detailing",
  },
  {
    number: "08",
    title: "General Arrangement & Erection Drawings",
    body: "Clear GA, layout, and erection information that helps steelwork teams understand assembly and site sequence.",
    href: "/services/general-arrangement-erection-drawings",
    visualSlug: "general-arrangement-erection-drawings",
  },
  {
    number: "09",
    title: "Fabrication Drawings",
    body: "Part and assembly drawing information organized for practical fabrication review and downstream production.",
    href: "/services/fabrication-drawings",
    visualSlug: "fabrication-drawings",
  },
  {
    number: "10",
    title: "As-Built Drawings",
    body: "Drawing updates prepared to document agreed completed-condition information for steelwork records.",
    href: "/services/as-built-drawings",
    visualSlug: "as-built-drawings",
  },
  {
    number: "11",
    title: "BOM & Material Lists",
    body: "Structured bill-of-material and material-list information that supports review, planning, and procurement workflows.",
    href: "/services/bom-material-lists",
    visualSlug: "bom-material-lists",
  },
  {
    number: "12",
    title: "Full Trade Takeoffs",
    body: "Complete trade takeoff support that organizes steelwork quantities into clear, reviewable scope information.",
    href: "/services/full-trade-takeoffs",
    visualSlug: "full-trade-takeoffs",
  },
];

const review =
  approvedReviews.find(item => item.id === "review-03") ?? approvedReviews[0]!;

function usePublicProjects() {
  const [projects, setProjects] = useState<PublicLibraryProject[]>([]);
  const [error, setError] = useState(false);
  useEffect(() => {
    let active = true;
    void loadPublicProjectLibrary()
      .then(library => {
        if (active) setProjects(library.projects);
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => {
      active = false;
    };
  }, []);
  return { projects, loading: !error && projects.length === 0, error };
}

export default function Home() {
  const { projects, loading } = usePublicProjects();
  const featured = useMemo(
    () => projects.filter(project => project.tier === "flagship").slice(0, 6),
    [projects]
  );
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setHeroIndex(index => (index + 1) % heroMedia.length),
      4600
    );
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const targetId = window.location.hash.replace("#", "");
    if (!targetId) return;

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  const paulMezzanine = projects.find(
    project => project.slug === "paul-mezzanine"
  );

  return (
    <div className="tes-site">
      <TesEntrance />
      <SiteHeader />
      <div className="retro-marquee" aria-label="TES technical update">
        <span className="sr-only">
          TES provides structural steel design, 3D modelling, detailing,
          fabrication drawings, and quantity takeoff support.
        </span>
        <div className="retro-marquee__track" aria-hidden="true">
          <span className="retro-marquee__blue">TES TECHNICAL UPDATE //</span>
          <span className="retro-marquee__yellow">STEEL MODELLING //</span>
          <span className="retro-marquee__green">DRAWINGS READY //</span>
          <span className="retro-marquee__red">PROJECT DESK //</span>
          <span className="retro-marquee__blue">TES TECHNICAL UPDATE //</span>
          <span className="retro-marquee__yellow">STEEL MODELLING //</span>
          <span className="retro-marquee__green">DRAWINGS READY //</span>
          <span className="retro-marquee__red">PROJECT DESK //</span>
        </div>
      </div>
      <main>
        <EngineeringStoryMotion>
          <section className="relative isolate min-h-[calc(100svh-4.5rem)] overflow-hidden border-b border-[var(--tes-line)]">
            <div
              className="absolute inset-0 overflow-hidden"
              aria-hidden="true"
            >
              {heroMedia.map((media, index) => (
                <img
                  className="tes-hero-media absolute inset-0 size-full object-cover object-center"
                  data-active={index === heroIndex}
                  src={media.src}
                  alt=""
                  aria-hidden="true"
                  fetchPriority={index === 0 ? "high" : "auto"}
                  key={media.id}
                  loading={index === 0 ? "eager" : "lazy"}
                />
              ))}
              <div className="tes-home-hero-overlay absolute inset-0" />
              <div className="tes-grid-surface absolute inset-0 opacity-55" />
            </div>
            <div className="container relative flex min-h-[calc(100svh-4.5rem)] items-end py-12 sm:py-16 lg:py-20">
              <div className="tes-inverse-copy max-w-4xl pb-2 lg:pb-7">
                <div
                  className="flex flex-wrap items-center gap-x-4 gap-y-2"
                  data-tes-hero-reveal
                >
                  <p className="tes-eyebrow">Structural steel engineering</p>
                  <span className="tes-hero-coordinate">TES / INTL / 2026</span>
                  <span className="retro-hot-badge" aria-hidden="true">
                    HOT!
                  </span>
                </div>
                <h1
                  className="tes-display mt-6 max-w-4xl text-[clamp(3.35rem,8.2vw,7.85rem)] font-semibold leading-[0.86]"
                  data-tes-hero-reveal
                >
                  <span className="retro-rainbow">
                    Engineering built on precision.
                  </span>
                </h1>
                <p
                  className="mt-8 max-w-xl text-base leading-7 text-[var(--tes-on-inverse)] sm:text-lg"
                  data-tes-hero-reveal
                >
                  TES turns project inputs into coordinated models, detailing,
                  fabrication drawings, and structured quantity information for
                  steelwork teams worldwide.
                </p>
                <div className="mt-9 flex flex-wrap gap-3" data-tes-hero-reveal>
                  <a className="tes-button-primary" href="/projects">
                    Explore projects{" "}
                    <ArrowDownRight className="size-4" aria-hidden="true" />
                  </a>
                  <a className="tes-button-secondary" href="/contact">
                    Request a quote{" "}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
                <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-[0.64rem] font-bold tracking-[0.13em] text-[var(--tes-muted-on-inverse)]">
                  <span>DESIGN</span>
                  <span>COORDINATION</span>
                  <span>DETAILING</span>
                  <span>DELIVERY</span>
                </div>
                <div className="retro-hit-counter mt-6" aria-label="TES project desk counter display">
                  <span>TES / PROJECT DESK</span>
                  <span aria-hidden="true">0000</span>
                </div>
              </div>
              <div
                className="absolute bottom-12 right-4 flex items-center gap-2 sm:right-6 lg:hidden"
                data-tes-hero-reveal
              >
                {heroMedia.map((media, index) => (
                  <button
                    aria-label={`Show ${media.title}`}
                    aria-pressed={index === heroIndex}
                    className="tes-hero-media-control grid size-11 place-items-center active:scale-95 motion-reduce:transition-none"
                    key={media.id}
                    onClick={() => setHeroIndex(index)}
                    type="button"
                    data-active={index === heroIndex}
                  >
                    <span
                      aria-hidden="true"
                      className={`block h-1.5 motion-reduce:transition-none ${index === heroIndex ? "bg-[var(--tes-orange)]" : "bg-[oklch(0.92_0.018_90_/_0.48)]"}`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </section>
        </EngineeringStoryMotion>
        <hr className="retro-groove" aria-hidden="true" />

        <section
          className="scroll-mt-24 border-b border-[var(--tes-line)] bg-[var(--tes-surface-soft)] text-[var(--tes-deep)]"
          id="services"
        >
          <div className="container py-16 lg:py-24">
            <div className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
              <div>
                <p className="tes-eyebrow !text-[var(--tes-deep)]">
                  Core services
                </p>
                <h2 className="tes-display mt-4 max-w-md text-4xl font-semibold leading-[0.93] sm:text-5xl">
                  Technical work, structured for delivery.
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-6 text-[oklch(0.31_0.03_246)] sm:text-base sm:leading-7">
                TES aligns technical modeling, detailing, drawings, and quantity
                information around the real decisions that fabrication,
                construction, and project teams need to make.
              </p>
            </div>
            <div className="mt-12 grid border-l border-t border-[oklch(0.25_0.025_246_/_0.16)] sm:grid-cols-2 xl:grid-cols-3">
              {servicePillars.map(service => {
                const visual = getCapabilityVisual(service.visualSlug);
                return (
                  <a
                    className="tes-service-card tes-mobile-motion-card group relative isolate overflow-hidden border-b border-r border-[oklch(0.25_0.025_246_/_0.16)] p-6 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--tes-orange)]"
                    key={service.title}
                    href={service.href}
                  >
                    {visual && (
                      <>
                        <img
                          className="absolute inset-0 -z-10 size-full object-cover opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 group-focus:opacity-100 motion-reduce:transition-none"
                          src={visual.imageUrl}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                        />
                        <span
                          className="absolute inset-0 -z-10 bg-[linear-gradient(145deg,oklch(0.1_0.02_246_/_0.95),oklch(0.13_0.022_246_/_0.72))] opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 group-focus:opacity-100 motion-reduce:transition-none"
                          aria-hidden="true"
                        />
                      </>
                    )}
                    <span className="tes-service-card__number text-[0.62rem] font-bold tracking-[0.14em] text-[var(--tes-cyan)]">
                      {service.number}
                    </span>
                    <h3 className="tes-service-card__title mt-10 font-['Space_Grotesk'] text-2xl font-semibold tracking-[-0.05em]">
                      {service.title}
                    </h3>
                    <p className="tes-service-card__body mt-4 text-sm leading-6 text-[oklch(0.31_0.03_246)]">
                      {service.body}
                    </p>
                    <ArrowUpRight
                      className="mt-8 size-4 text-[var(--tes-orange)] transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section className="container scroll-mt-24 py-16 lg:py-24" id="process">
          <SectionIntro
            eyebrow="Our process"
            title="A clear route from input to project-ready output."
            description="The workflow is structured around the practical information needs of a steelwork scope. Each stage can be reviewed independently while remaining connected to the wider delivery path."
          />
          <div className="mt-10">
            <WorkflowRail />
          </div>
        </section>

        <section
          className="scroll-mt-24 border-y border-[var(--tes-line)] bg-[var(--tes-surface-raised)]"
          id="projects"
        >
          <div className="container py-16 lg:py-24">
            <SectionIntro
              eyebrow="Selected work"
              title="Real project outputs, curated for clear technical understanding."
              description="Explore a focused selection of TES project work across structural frames, mezzanine structures, quantity-led scopes, and detailing outputs."
              action={
                <a className="tes-button-secondary" href="/projects">
                  View all projects{" "}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              }
            />
            <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {loading
                ? Array.from({ length: 6 }, (_, index) => (
                    <div
                      className="h-[28rem] animate-pulse border border-[var(--tes-line)] bg-[oklch(0.25_0.025_246)]"
                      key={index}
                    />
                  ))
                : featured.map((project, index) => (
                    <ProjectCard
                      key={project.slug}
                      project={project}
                      priority={index < 2}
                    />
                  ))}
            </div>
          </div>
        </section>

        <section className="container py-16 lg:py-24">
          <SectionIntro
            eyebrow="Project outputs"
            title="See the technical progression, not just the final image."
            description="The project system connects drawing, structural model, detail, quantity, and delivery context whenever approved project material supports that progression."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
            <div className="tes-tech-card retro-window p-6 sm:p-8">
              <Layers3
                className="size-6 text-[var(--tes-orange)]"
                aria-hidden="true"
              />
              <p className="tes-eyebrow mt-10">Paul mezzanine</p>
              <h3 className="tes-display mt-4 text-4xl font-semibold leading-[0.93] text-[var(--tes-on-surface)]">
                From structural frame to detailing context.
              </h3>
              <p className="mt-6 max-w-md text-sm leading-6 text-[var(--tes-muted)]">
                A supplied model set gives this project a clearer view of the
                platform, joist layout, stairs, supports, and detailed framing
                context. The public display stays focused on selected outputs
                rather than raw source files.
              </p>
              <figure className="tes-inverse-surface mt-7 overflow-hidden border border-[var(--tes-line)]">
                <img
                  className="aspect-[1.7] w-full object-cover"
                  src={illustrativeCoordinationVisual.src}
                  alt={illustrativeCoordinationVisual.alt}
                  loading="lazy"
                />
                <figcaption className="border-t border-[var(--tes-line-on-inverse)] px-3 py-2 text-[0.56rem] font-bold uppercase tracking-[0.13em] text-[var(--tes-muted-on-inverse)]">
                  {illustrativeCoordinationVisual.caption}
                </figcaption>
              </figure>
              {paulMezzanine && (
                <a
                  className="tes-button-primary mt-7"
                  href={`/projects/${paulMezzanine.slug}`}
                >
                  Explore project outputs{" "}
                  <ChevronRight className="size-4" aria-hidden="true" />
                </a>
              )}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {paulMezzanine?.outputs
                .filter(output => output.imageUrl)
                .slice(-3)
                .map((output, index) => (
                  <figure
                    className={`relative overflow-hidden border border-[var(--tes-line)] bg-[var(--tes-surface-soft)] ${index === 0 ? "sm:col-span-2" : ""}`}
                    key={output.id}
                  >
                    <img
                      className={`w-full object-cover mix-blend-multiply ${index === 0 ? "aspect-[1.72]" : "aspect-[1.18]"}`}
                      src={output.imageUrl!}
                      alt={output.altText}
                      loading="lazy"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[oklch(0.125_0.018_247_/_0.92)] to-transparent p-4 pt-14">
                      <p className="text-[0.6rem] font-bold tracking-[0.12em] text-[var(--tes-orange)]">
                        {output.title.toUpperCase()}
                      </p>
                    </figcaption>
                  </figure>
                ))}
            </div>
          </div>
        </section>

        <section
          className="scroll-mt-24 border-y border-[var(--tes-line)] bg-[var(--tes-surface-soft)] text-[var(--tes-deep)]"
          id="reviews"
        >
          <div className="container grid gap-8 py-16 lg:grid-cols-[0.76fr_1.24fr] lg:py-24">
            <div>
              <p className="tes-eyebrow !text-[var(--tes-deep)]">
                {reviewPresentation.eyebrow}
              </p>
              <h2 className="tes-display mt-4 max-w-md text-4xl font-semibold leading-[0.93] sm:text-5xl">
                {reviewPresentation.title}
              </h2>
              <p className="mt-6 max-w-md text-sm leading-6 text-[oklch(0.31_0.03_246)]">
                {reviewPresentation.description}
              </p>
              <a
                className="mt-8 inline-flex items-center gap-2 text-[0.67rem] font-bold tracking-[0.12em] text-[var(--tes-deep)] underline decoration-[var(--tes-orange)] decoration-2 underline-offset-5"
                href="/reviews"
              >
                {reviewPresentation.actionLabel}{" "}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
            <ReviewQuote
              review={review}
              className="border-l-2 border-[var(--tes-orange)] pl-6 sm:pl-9"
              quoteClassName="font-['Space_Grotesk'] text-2xl font-medium leading-[1.18] tracking-[-0.045em] sm:text-4xl"
              attributionClassName="mt-8 text-sm font-semibold"
              metadataClassName="ml-3 text-[0.66rem] font-bold tracking-[0.12em] text-[var(--tes-cyan)]"
            />
          </div>
        </section>

        <section className="container scroll-mt-24 py-16 lg:py-24" id="about">
          <div className="grid gap-9 lg:grid-cols-[0.72fr_1.28fr]">
            <div>
              <p className="tes-eyebrow">Leadership</p>
              <h2 className="tes-display mt-4 max-w-md text-4xl font-semibold leading-[0.93] text-[var(--tes-on-surface)] sm:text-5xl">
                Direct engineering leadership.
              </h2>
              <p className="mt-6 max-w-md text-sm leading-6 text-[var(--tes-muted)]">
                TES is led by an engineering-focused team with a clear point of
                contact for every project conversation.
              </p>
              <a
                className="mt-8 inline-flex items-center gap-2 text-[0.67rem] font-bold tracking-[0.12em] text-[var(--tes-orange)]"
                href="/about"
              >
                About TES{" "}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {leadershipProfiles.map(profile => (
                <LeadershipCard key={profile.name} {...profile} />
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-[var(--tes-line)] bg-[var(--tes-surface-raised)]">
          <div className="container grid gap-9 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:py-24">
            <div className="self-center">
              <p className="tes-eyebrow">Workflow visual</p>
              <h2 className="tes-display mt-4 text-4xl font-semibold leading-[0.93] text-[var(--tes-on-surface)] sm:text-5xl">
                From model to deliverable.
              </h2>
              <p className="mt-6 max-w-md text-sm leading-6 text-[var(--tes-muted)]">
                A paced visual sequence introduces the relationship between
                structural context, coordinated models, technical detailing, and
                fabrication-ready output without making a project-specific
                claim.
              </p>
            </div>
            <WorkflowVisualSequence />
          </div>
        </section>

        <section
          className="retro-construction-panel relative scroll-mt-24 overflow-hidden border-t border-[var(--tes-line)]"
          id="contact"
        >
          <div
            className="tes-grid-surface absolute inset-0 opacity-60"
            aria-hidden="true"
          />
          <div className="container relative grid gap-8 py-20 lg:grid-cols-[1fr_auto] lg:items-end lg:py-28">
            <div>
              <p className="tes-eyebrow">Start a project discussion</p>
              <h2 className="tes-display mt-4 max-w-3xl text-5xl font-semibold leading-[0.89] text-[var(--tes-on-surface)] sm:text-7xl">
                Bring the scope. We will build the next technical step.
              </h2>
              <p className="mt-6 max-w-xl text-sm leading-6 text-[var(--tes-muted)]">
                Tell TES about the project, required service, and delivery
                timeline. Supporting files remain private within the secure
                enquiry process.
              </p>
              <div
                className="tes-handoff-list mt-8"
                aria-label="Enquiry preparation guide"
              >
                <span>01 / SERVICE ROUTE</span>
                <span>02 / PROJECT INPUTS</span>
                <span>03 / DELIVERY TIMING</span>
              </div>
              <div className="retro-colour-grid mt-7" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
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
