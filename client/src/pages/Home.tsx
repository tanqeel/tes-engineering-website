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
import BrandMark from "@/components/BrandMark";
import EngineeringStoryMotion from "@/components/EngineeringStoryMotion";
import LeadershipCard from "@/components/LeadershipCard";
import ProjectCard from "@/components/ProjectCard";
import ReviewQuote from "@/components/ReviewQuote";
import SectionIntro from "@/components/SectionIntro";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import VideoModule from "@/components/VideoModule";
import WorkflowRail from "@/components/WorkflowRail";
import { approvedReviews } from "@/content/reviews";
import {
  loadPublicProjectLibrary,
  type PublicLibraryProject,
} from "@/lib/publicProjectLibrary";

const servicePillars = [
  {
    number: "01",
    title: "Structural Steel Design",
    body: "Clear structural-steel scope and coordinated design context for buildable project decisions.",
    href: "/services/structural-steel-detailing",
  },
  {
    number: "02",
    title: "3D Steel Modeling & Detailing",
    body: "Model-led steel detailing that gives project teams a coordinated technical view before production output.",
    href: "/services/3d-modeling",
  },
  {
    number: "03",
    title: "Steel Detailing & Shop Drawings",
    body: "Drawing packages and fabrication context shaped around how steel information is used downstream.",
    href: "/services/shop-drawing-production",
  },
  {
    number: "04",
    title: "Fabrication Data & CNC Outputs",
    body: "Fabrication-ready data, CNC support, and approved material information organized for production workflows.",
    href: "/services/fabrication-ready-output",
  },
  {
    number: "05",
    title: "Quantity Takeoff, BOQ & Material Estimation",
    body: "Material and quantity information to support structured steelwork takeoff, BOQ, MTO, and BOM workflows.",
    href: "/services/quantity-takeoff-estimation",
  },
  {
    number: "06",
    title: "Steel Cost Estimation & Procurement Support",
    body: "Cost, material, and procurement-support context for clear steelwork decision-making.",
    href: "/services/ifc-bim-coordination",
  },
];

const review =
  approvedReviews.find(item => item.id === "review-03") ?? approvedReviews[0]!;

const videoSrc = "/manus-storage/tes-model-to-deliverable-loop_a17a4300.mp4";
const videoPoster =
  "/manus-storage/tes-model-to-deliverable-poster_5665f15b.jpg";

const heroMedia = [
  {
    id: "workflow-visual",
    type: "video" as const,
    title: "From Model to Deliverable",
    detail:
      "A connected view of the TES workflow from model context to deliverable.",
    src: videoSrc,
    poster: videoPoster,
  },
  {
    id: "paul-mezzanine-overview",
    type: "image" as const,
    title: "Paul Mezzanine Structural Model",
    detail: "3D modeling and detailing context",
    src: "/manus-storage/paul-mezzanine-model-overview_13e4d41a.webp",
  },
  {
    id: "tukwila-structural-frame",
    type: "image" as const,
    title: "Tukwila Structural Frame",
    detail: "Structural detailing and shop-drawing context",
    src: "/manus-storage/tukwila-isometric-steel-frame_2893d1cd.webp",
  },
  {
    id: "paul-mezzanine-detail",
    type: "image" as const,
    title: "Paul Mezzanine Framing Detail",
    detail: "Model, member, and connection context",
    src: "/manus-storage/paul-mezzanine-model-detail_d25f15d4.webp",
  },
];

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
  const activeHeroMedia = heroMedia[heroIndex % heroMedia.length];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setHeroIndex(index => (index + 1) % heroMedia.length),
      6500
    );
    return () => window.clearInterval(timer);
  }, []);

  const paulMezzanine = projects.find(
    project => project.slug === "paul-mezzanine"
  );

  return (
    <div className="tes-site">
      <SiteHeader />
      <main>
        <EngineeringStoryMotion>
          <section className="relative isolate min-h-[calc(100svh-4.5rem)] overflow-hidden border-b border-[var(--tes-line)]">
            <div
              className="absolute inset-0 overflow-hidden"
              aria-hidden="true"
            >
              {activeHeroMedia.type === "image" ? (
                <img
                  key={activeHeroMedia.id}
                  className="tes-hero-media absolute inset-0 size-full object-cover object-center"
                  src={activeHeroMedia.src}
                  alt=""
                />
              ) : (
                <video
                  className="size-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster={activeHeroMedia.poster}
                >
                  <source src={activeHeroMedia.src} type="video/mp4" />
                </video>
              )}
              <div className="absolute inset-0 bg-[linear-gradient(90deg,oklch(0.11_0.018_247_/_0.98)_0%,oklch(0.11_0.018_247_/_0.88)_42%,oklch(0.11_0.018_247_/_0.58)_100%)]" />
              <div className="tes-grid-surface absolute inset-0 opacity-55" />
            </div>
            <div className="container relative grid min-h-[calc(100svh-4.5rem)] items-end gap-8 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.02fr)_minmax(19rem,0.54fr)] lg:py-20">
              <div className="max-w-4xl pb-2 lg:pb-7">
                <div className="mb-8" data-tes-hero-reveal>
                  <BrandMark compact tone="light" />
                </div>
                <p className="tes-eyebrow" data-tes-hero-reveal>
                  Structural steel engineering
                </p>
                <h1
                  className="tes-display mt-6 max-w-4xl text-[clamp(3.35rem,8.2vw,7.85rem)] font-semibold leading-[0.86] text-[var(--tes-paper)]"
                  data-tes-hero-reveal
                >
                  Engineering built on precision.
                </h1>
                <p
                  className="mt-8 max-w-xl text-base leading-7 text-[var(--tes-paper)] sm:text-lg"
                  data-tes-hero-reveal
                >
                  TES turns project inputs into coordinated models, detailing,
                  fabrication drawings, and structured quantity information for
                  steelwork teams across international markets.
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
                <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-[0.64rem] font-bold tracking-[0.13em] text-[var(--tes-ice)]">
                  <span>DESIGN</span>
                  <span>COORDINATION</span>
                  <span>DETAILING</span>
                  <span>DELIVERY</span>
                </div>
              </div>
              <div
                className="self-end border border-[var(--tes-line)] bg-[oklch(0.11_0.018_247_/_0.72)] p-5 backdrop-blur-md sm:p-6"
                data-tes-hero-reveal
              >
                <p className="text-[0.61rem] font-bold tracking-[0.14em] text-[var(--tes-orange)]">
                  PROJECT MEDIA / {String(heroIndex + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-5 font-['Space_Grotesk'] text-2xl font-semibold tracking-[-0.05em] text-[var(--tes-paper)]">
                  {activeHeroMedia.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-[var(--tes-ice)]">
                  {activeHeroMedia.detail}
                </p>
                <div
                  className="mt-7 flex gap-2"
                  aria-label="Choose hero project media"
                >
                  {heroMedia.map((media, index) => (
                    <button
                      key={media.id}
                      type="button"
                      onClick={() => setHeroIndex(index)}
                      className={`h-1.5 flex-1 transition-colors ${index === heroIndex ? "bg-[var(--tes-orange)]" : "bg-[var(--tes-line)] hover:bg-[var(--tes-ice)]"}`}
                      aria-label={`Show ${media.title}`}
                      aria-pressed={index === heroIndex}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>
        </EngineeringStoryMotion>

        <section
          className="border-b border-[var(--tes-line)] bg-[var(--tes-paper)] text-[var(--tes-deep)]"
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
              {servicePillars.map(service => (
                <a
                  className="group border-b border-r border-[oklch(0.25_0.025_246_/_0.16)] p-6 transition-colors hover:bg-[oklch(0.92_0.018_90)]"
                  key={service.title}
                  href={service.href}
                >
                  <span className="text-[0.62rem] font-bold tracking-[0.14em] text-[var(--tes-cyan)]">
                    {service.number}
                  </span>
                  <h3 className="mt-10 font-['Space_Grotesk'] text-2xl font-semibold tracking-[-0.05em]">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-sm leading-6 text-[oklch(0.31_0.03_246)]">
                    {service.body}
                  </p>
                  <ArrowUpRight
                    className="mt-8 size-4 text-[var(--tes-orange)] transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="container py-16 lg:py-24" id="process">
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
          className="border-y border-[var(--tes-line)] bg-[oklch(0.205_0.024_246)]"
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
            <div className="tes-tech-card p-6 sm:p-8">
              <Layers3
                className="size-6 text-[var(--tes-orange)]"
                aria-hidden="true"
              />
              <p className="tes-eyebrow mt-10">Paul mezzanine</p>
              <h3 className="tes-display mt-4 text-4xl font-semibold leading-[0.93] text-[var(--tes-paper)]">
                From structural frame to detailing context.
              </h3>
              <p className="mt-6 max-w-md text-sm leading-6 text-[var(--tes-ice)]">
                A supplied model set gives this project a clearer view of the
                platform, joist layout, stairs, supports, and detailed framing
                context. The public display stays focused on selected outputs
                rather than raw source files.
              </p>
              {paulMezzanine && (
                <a
                  className="tes-button-primary mt-9"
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
                    className={`relative overflow-hidden border border-[var(--tes-line)] bg-[var(--tes-paper)] ${index === 0 ? "sm:col-span-2" : ""}`}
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

        <section className="border-y border-[var(--tes-line)] bg-[var(--tes-paper)] text-[var(--tes-deep)]">
          <div className="container grid gap-8 py-16 lg:grid-cols-[0.76fr_1.24fr] lg:py-24">
            <div>
              <p className="tes-eyebrow !text-[var(--tes-deep)]">
                Client perspective
              </p>
              <h2 className="tes-display mt-4 max-w-md text-4xl font-semibold leading-[0.93] sm:text-5xl">
                Practical output matters.
              </h2>
              <p className="mt-6 max-w-md text-sm leading-6 text-[oklch(0.31_0.03_246)]">
                Approved client reviews sit independently from project identity
                and support the broader TES service experience.
              </p>
              <a
                className="mt-8 inline-flex items-center gap-2 text-[0.67rem] font-bold tracking-[0.12em] text-[var(--tes-deep)] underline decoration-[var(--tes-orange)] decoration-2 underline-offset-5"
                href="/reviews"
              >
                Read client reviews{" "}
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

        <section className="container py-16 lg:py-24">
          <div className="grid gap-9 lg:grid-cols-[0.72fr_1.28fr]">
            <div>
              <p className="tes-eyebrow">Leadership</p>
              <h2 className="tes-display mt-4 max-w-md text-4xl font-semibold leading-[0.93] text-[var(--tes-paper)] sm:text-5xl">
                Direct engineering leadership.
              </h2>
              <p className="mt-6 max-w-md text-sm leading-6 text-[var(--tes-ice)]">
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
              <LeadershipCard
                name="Engr. Muhammad Imran"
                role="CEO"
                imageUrl="/manus-storage/muhammad-imran_3d79dd2d.webp"
                imageAlt="Engr. Muhammad Imran, CEO of Top Engineering Solutions"
              />
              <LeadershipCard
                name="Engr. Aqeel Arif"
                role="Director"
                imageUrl="/manus-storage/aqeel-arif_d3023106.webp"
                imageAlt="Engr. Aqeel Arif, Director of Top Engineering Solutions"
              />
            </div>
          </div>
        </section>

        <section className="border-t border-[var(--tes-line)] bg-[oklch(0.205_0.024_246)]">
          <div className="container grid gap-9 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:py-24">
            <div className="self-center">
              <p className="tes-eyebrow">Workflow visual</p>
              <h2 className="tes-display mt-4 text-4xl font-semibold leading-[0.93] text-[var(--tes-paper)] sm:text-5xl">
                From model to deliverable.
              </h2>
              <p className="mt-6 max-w-md text-sm leading-6 text-[var(--tes-ice)]">
                A silent TES-branded workflow visual introduces the relationship
                between structural linework, steel context, quantities, and
                delivery without making a project-specific claim.
              </p>
            </div>
            <VideoModule
              title="From Model to Deliverable"
              caption="A representative TES workflow visual. It is muted by default and can be paused at any time."
              videoSrc={videoSrc}
              posterSrc={videoPoster}
              mediaDisclosure="ai-assisted-representative"
            />
          </div>
        </section>

        <section className="relative overflow-hidden border-t border-[var(--tes-line)]">
          <div
            className="tes-grid-surface absolute inset-0 opacity-60"
            aria-hidden="true"
          />
          <div className="container relative grid gap-8 py-20 lg:grid-cols-[1fr_auto] lg:items-end lg:py-28">
            <div>
              <p className="tes-eyebrow">Start a project discussion</p>
              <h2 className="tes-display mt-4 max-w-3xl text-5xl font-semibold leading-[0.89] text-[var(--tes-paper)] sm:text-7xl">
                Bring the scope. We will build the next technical step.
              </h2>
              <p className="mt-6 max-w-xl text-sm leading-6 text-[var(--tes-ice)]">
                Tell TES about the project, required service, and delivery
                timeline. Supporting files remain private within the secure
                enquiry process.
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
