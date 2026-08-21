import { ArrowUpRight, Filter, Loader2, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import SectionIntro from "@/components/SectionIntro";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import {
  loadPublicProjectLibrary,
  summarizePublicProjectLibrary,
  type PublicLibraryProject,
} from "@/lib/publicProjectLibrary";

function useProjectLibrary() {
  const [projects, setProjects] = useState<PublicLibraryProject[]>([]);
  const [error, setError] = useState(false);
  useEffect(() => {
    let active = true;
    void loadPublicProjectLibrary()
      .then(library => active && setProjects(library.projects))
      .catch(() => active && setError(true));
    return () => {
      active = false;
    };
  }, []);
  return { projects, loading: projects.length === 0 && !error, error };
}

export default function ProjectsIndex() {
  const { projects, loading, error } = useProjectLibrary();
  const [query, setQuery] = useState("");
  const [market, setMarket] = useState("all");
  const [service, setService] = useState("all");
  const [modelOnly, setModelOnly] = useState(false);
  const [representativeLimit, setRepresentativeLimit] = useState(12);
  const archiveCoverage = useMemo(
    () => summarizePublicProjectLibrary(projects),
    [projects]
  );
  const markets = useMemo(
    () => Array.from(new Set(projects.map(project => project.market))).sort(),
    [projects]
  );
  const services = useMemo(
    () =>
      Array.from(new Set(projects.flatMap(project => project.services))).sort(),
    [projects]
  );
  const filtered = useMemo(
    () =>
      projects.filter(project => {
        const haystack =
          `${project.title} ${project.projectType} ${project.market} ${project.services.join(" ")}`.toLowerCase();
        return (
          (market === "all" || project.market === market) &&
          (service === "all" || project.services.includes(service)) &&
          (!modelOnly || Boolean(project.modelUrl)) &&
          (!query.trim() || haystack.includes(query.trim().toLowerCase()))
        );
      }),
    [projects, market, modelOnly, query, service]
  );
  const featured = filtered.filter(project => project.tier === "flagship");
  const representative = filtered.filter(
    project => project.tier !== "flagship"
  );
  const visibleRepresentative = representative.slice(0, representativeLimit);

  useEffect(
    () => setRepresentativeLimit(12),
    [query, market, modelOnly, service]
  );

  return (
    <div className="tes-site">
      <SiteHeader />
      <main>
        <section className="border-b border-[var(--tes-line)]">
          <div className="container grid gap-9 py-16 lg:grid-cols-[0.82fr_1.18fr] lg:py-24">
            <div>
              <p className="tes-eyebrow">Project field</p>
              <h1 className="tes-display mt-4 text-5xl font-semibold leading-[0.9] text-[var(--tes-paper)] sm:text-7xl">
                Engineering work, made clear through selected outputs.
              </h1>
            </div>
            <p className="self-end max-w-xl text-base leading-7 text-[var(--tes-ice)]">
              Explore the complete current approved public library of TES
              projects. Every entry comes from the same controlled project
              system used by services, project dossiers, technical outputs, and
              search content.
            </p>
          </div>
        </section>
        {!loading && !error && projects.length > 0 && (
          <section className="border-b border-[var(--tes-line)] bg-[oklch(0.18_0.022_246)]">
            <div className="container grid gap-5 py-6 lg:grid-cols-[auto_1fr] lg:items-center">
              <div className="border-l-2 border-[var(--tes-orange)] pl-4">
                <p className="text-[0.62rem] font-bold tracking-[0.14em] text-[var(--tes-orange)]">
                  APPROVED PUBLIC LIBRARY
                </p>
                <p className="mt-1 font-['Space_Grotesk'] text-3xl font-semibold text-[var(--tes-paper)]">
                  {archiveCoverage.projectCount} records
                </p>
              </div>
              <div>
                <p className="max-w-3xl text-sm leading-6 text-[var(--tes-ice)]">
                  The full current public project field spans{" "}
                  {archiveCoverage.markets.length} markets,{" "}
                  {archiveCoverage.projectTypes.length} evidence-backed project
                  types, and {archiveCoverage.modelReadyCount} managed
                  interactive models. Filters narrow the approved library; they
                  never reveal archive-source files.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {archiveCoverage.markets.map(item => (
                    <span
                      className="border border-[var(--tes-line)] px-2.5 py-1 text-[0.58rem] font-bold tracking-[0.12em] text-[var(--tes-cyan)]"
                      key={item}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}
        <section className="container py-12 lg:py-16">
          <div className="grid gap-4 border border-[var(--tes-line)] bg-[oklch(0.18_0.022_246)] p-4 lg:grid-cols-[1fr_0.45fr_0.55fr_auto] lg:items-center">
            <label className="flex min-h-11 items-center gap-3 border border-[var(--tes-line)] bg-[var(--tes-deep)] px-3">
              <Search
                className="size-4 text-[var(--tes-cyan)]"
                aria-hidden="true"
              />
              <span className="sr-only">Search projects</span>
              <input
                className="w-full bg-transparent text-sm text-[var(--tes-paper)] outline-none placeholder:text-[var(--tes-ice)]"
                placeholder="Search projects, markets, or services"
                value={query}
                onChange={event => setQuery(event.target.value)}
              />
            </label>
            <label className="flex min-h-11 items-center gap-2 border border-[var(--tes-line)] bg-[var(--tes-deep)] px-3 text-sm text-[var(--tes-paper)]">
              <span className="sr-only">Filter by market</span>
              <select
                className="w-full bg-transparent outline-none"
                value={market}
                onChange={event => setMarket(event.target.value)}
              >
                <option value="all">All markets</option>
                {markets.map(item => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex min-h-11 items-center gap-2 border border-[var(--tes-line)] bg-[var(--tes-deep)] px-3 text-sm text-[var(--tes-paper)]">
              <span className="sr-only">Filter by service</span>
              <select
                className="w-full bg-transparent outline-none"
                value={service}
                onChange={event => setService(event.target.value)}
              >
                <option value="all">All services</option>
                {services.map(item => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            <div className="flex items-center justify-end gap-2 px-2 text-[0.63rem] font-bold tracking-[0.12em] text-[var(--tes-cyan)]">
              <Filter className="size-4" aria-hidden="true" /> {filtered.length}{" "}
              PROJECTS
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              className={`border px-4 py-2 text-[0.62rem] font-bold tracking-[0.12em] transition-colors ${
                modelOnly
                  ? "border-[var(--tes-orange)] bg-[var(--tes-orange)] text-[var(--tes-deep)]"
                  : "border-[var(--tes-line)] text-[var(--tes-ice)] hover:border-[var(--tes-cyan)] hover:text-[var(--tes-paper)]"
              }`}
              type="button"
              aria-pressed={modelOnly}
              onClick={() => setModelOnly(value => !value)}
            >
              INTERACTIVE MODELS · {archiveCoverage.modelReadyCount}
            </button>
            <p className="text-xs text-[var(--tes-ice)]">
              Shows only projects with a controlled web-ready model derivative.
            </p>
          </div>
        </section>
        <section className="container pb-16 lg:pb-24">
          {loading ? (
            <div className="flex min-h-80 items-center justify-center gap-3 text-sm text-[var(--tes-ice)]">
              <Loader2 className="size-5 animate-spin" aria-hidden="true" />
              Loading TES projects…
            </div>
          ) : error ? (
            <div className="tes-tech-card p-8 text-sm text-[var(--tes-ice)]">
              The public project library is temporarily unavailable. Please try
              again shortly.
            </div>
          ) : filtered.length === 0 ? (
            <div className="tes-tech-card p-8 text-sm text-[var(--tes-ice)]">
              No projects match these filters. Clear a filter or try a different
              search term.
            </div>
          ) : (
            <div className="space-y-16">
              <div>
                <SectionIntro
                  eyebrow="Featured projects"
                  title="Flagship technical stories."
                  description="Projects selected for their visual clarity, technical range, and approved public outputs."
                />
                <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {featured.map((project, index) => (
                    <ProjectCard
                      project={project}
                      priority={index < 2}
                      key={project.slug}
                    />
                  ))}
                </div>
              </div>
              {representative.length > 0 && (
                <div>
                  <SectionIntro
                    eyebrow="Project library"
                    title="Representative scope across the public project field."
                    description="A broader project index that keeps the same service mappings and controlled public derivatives as the featured work."
                  />
                  <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {visibleRepresentative.map(project => (
                      <ProjectCard project={project} key={project.slug} />
                    ))}
                  </div>
                  {visibleRepresentative.length < representative.length && (
                    <div className="mt-10 text-center">
                      <button
                        className="tes-button-secondary"
                        type="button"
                        onClick={() =>
                          setRepresentativeLimit(limit => limit + 12)
                        }
                      >
                        Load{" "}
                        {Math.min(
                          12,
                          representative.length - visibleRepresentative.length
                        )}{" "}
                        more projects
                      </button>
                      <p className="mt-4 text-[0.63rem] font-bold tracking-[0.12em] text-[var(--tes-ice)]">
                        SHOWING {visibleRepresentative.length} OF{" "}
                        {representative.length} REPRESENTATIVE PROJECTS
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </section>
        <section className="border-t border-[var(--tes-line)] bg-[oklch(0.205_0.024_246)]">
          <div className="container grid gap-8 py-16 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="tes-eyebrow">A project in mind?</p>
              <h2 className="tes-display mt-4 max-w-2xl text-4xl font-semibold leading-[0.93] text-[var(--tes-paper)] sm:text-5xl">
                Use the project field to find relevant work, then tell us about
                the next scope.
              </h2>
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
