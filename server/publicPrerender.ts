import {
  publicProjectSummary,
  type PublicLibraryProject,
} from "@shared/publicProjectRegistry";
import {
  listPublishedProjectLinksByServiceSlug,
  listPublishedProjects,
  listPublishedServices,
} from "./catalogue";

const DEFAULT_DESCRIPTION =
  "Structural steel design, 3D modelling and detailing, fabrication and shop drawings, and trade takeoff support from Top Engineering Solutions.";

export type PublicFallback = {
  html: string;
  title: string;
  description: string;
  canonicalPath: string;
  status: 200;
  noindex?: boolean;
};

export function escapeHtml(value: string) {
  return value.replace(
    /[&<>'"]/g,
    character =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[
        character
      ] || character
  );
}

function pageShell(heading: string, summary: string, body: string) {
  return `<main><header><p>Top Engineering Solutions</p><nav><a href="/">Home</a><a href="/projects">Projects</a><a href="/services/structural-steel-detailing">Services</a><a href="/process">Our Process</a><a href="/about">About TES</a><a href="/contact">Contact</a></nav></header><section><h1>${escapeHtml(heading)}</h1><p>${escapeHtml(summary)}</p>${body}</section></main>`;
}

function unavailable(path: string): PublicFallback {
  return {
    html: pageShell(
      "Project record unavailable",
      "This public record is not available.",
      "<p>Return to the TES project field to explore controlled public project outputs.</p>"
    ),
    title: "Page Not Found | TES Engineering",
    description: "The requested TES public page is unavailable.",
    canonicalPath: path,
    status: 200,
    noindex: true,
  };
}

function registryList(projects: PublicLibraryProject[]) {
  return projects
    .map(
      project =>
        `<li><a href="/projects/${encodeURIComponent(project.slug)}">${escapeHtml(project.title)}</a> — ${escapeHtml(project.projectType)}</li>`
    )
    .join("");
}

async function publishedProjectPages(): Promise<PublicLibraryProject[]> {
  const projects = await listPublishedProjects();
  return projects.map(project => ({
    slug: project.slug,
    title: project.title,
    tier: project.featuredRank === 1 ? "flagship" : "representative",
    market: project.market,
    projectType: project.projectType || "Structural steel project",
    services: [],
    serviceSlugs: [],
    publicationState: "published",
    featuredRank: project.featuredRank,
    imageUrl: project.hero?.storageUrl ?? null,
    modelUrl: null,
    outputs: [],
    comparisonPairs: [],
  }));
}

export async function renderPublicFallback(
  path: string,
  origin?: string
): Promise<PublicFallback> {
  if (path === "/") {
    const services = await listPublishedServices();
    const serviceList = services
      .map(
        service =>
          `<li><a href="/services/${encodeURIComponent(service.slug)}">${escapeHtml(service.name)}</a></li>`
      )
      .join("");
    const projects = await publishedProjectPages();
    const projectList = registryList(projects.slice(0, 9));
    return {
      html: pageShell(
        "Engineering built on precision.",
        DEFAULT_DESCRIPTION,
        `<h2>Capabilities</h2><ul>${serviceList}</ul><h2>Selected projects</h2><ul>${projectList}</ul><p>Project media is presented through controlled public derivatives. Source PDF, DWG, DXF, IFC, ZIP, and archive files remain private.</p>`
      ),
      title: "TES Engineering | Structural Steel Design, Modelling & Drawings",
      description: DEFAULT_DESCRIPTION,
      canonicalPath: "/",
      status: 200,
    };
  }

  if (path === "/services") {
    const services = await listPublishedServices();
    const serviceList = services
      .map(
        service =>
          `<li><a href="/services/${encodeURIComponent(service.slug)}">${escapeHtml(service.name)}</a></li>`
      )
      .join("");
    return {
      html: pageShell(
        "Steelwork support, from coordinated scope to fabrication data.",
        "Explore the twelve TES services, from structural steel design and modelling through detailing, fabrication data, quantity information, and project support.",
        `<h2>TES services</h2><ul>${serviceList}</ul>`
      ),
      title: "Services | TES Engineering",
      description:
        "Explore the twelve TES structural steel services, including design, modelling, detailing, fabrication data, quantity information, and project support.",
      canonicalPath: path,
      status: 200,
    };
  }

  if (path === "/projects") {
    const projects = await publishedProjectPages();
    return {
      html: pageShell(
        "Engineering work, made clear through selected outputs.",
        "Explore the controlled public TES project field.",
        `<h2>Public projects</h2><ul>${registryList(projects)}</ul>`
      ),
      title: "Projects | TES Engineering",
      description:
        "Explore controlled public project outputs from TES structural steel design, 3D modelling, detailing, fabrication drawings, and takeoff support.",
      canonicalPath: path,
      status: 200,
    };
  }

  if (path === "/contact")
    return {
      html: pageShell(
        "Bring the scope into focus.",
        "Share the project requirements, required service, and delivery context through the secure TES enquiry path.",
        "<p>Optional supporting files are handled privately and are not placed in the public project library.</p>"
      ),
      title: "Request a Quote | TES Engineering",
      description:
        "Share a structural steel scope with Top Engineering Solutions through a secure project enquiry path with private supporting-file handling.",
      canonicalPath: path,
      status: 200,
    };
  if (path === "/about")
    return {
      html: pageShell(
        "Built for the technical decisions behind steelwork.",
        "TES supports structural-steel project teams with coordinated modeling, detailing, drawings, and quantity information.",
        "<p>TES presents verified leadership and controlled public project outputs only.</p>"
      ),
      title: "About TES | Top Engineering Solutions",
      description:
        "Learn about Top Engineering Solutions and its structural steel design, modelling, detailing, drawing, and takeoff capabilities.",
      canonicalPath: path,
      status: 200,
    };
  if (path === "/process")
    return {
      html: pageShell(
        "A connected technical delivery path.",
        "TES organizes inputs, model context, detailing, drawings, quantity information, and delivery around the agreed project scope.",
        "<p>Interactive technical views retain static labelled alternatives.</p>"
      ),
      title: "Our Process | TES Engineering",
      description:
        "Explore the TES engineering workflow from project inputs to model context, detailing, drawings, quantities, and delivery.",
      canonicalPath: path,
      status: 200,
    };
  if (path === "/reviews")
    return {
      html: pageShell(
        "What clients value in the work.",
        "Approved client reviews describe the TES service experience independently from project identity.",
        "<p>Reviews are not attached to a project unless that relationship has been separately verified.</p>"
      ),
      title: "Client Reviews | TES Engineering",
      description:
        "Read approved client perspectives on TES structural steel detailing, shop drawings, coordination, and fabrication support.",
      canonicalPath: path,
      status: 200,
    };
  if (path === "/privacy")
    return {
      html: pageShell(
        "Project details stay on the project side of the boundary.",
        "TES uses project-enquiry information to understand and respond to the stated engineering scope.",
        "<p>Optional supporting files are validated before private storage. Raw PDF, DWG, DXF, IFC, ZIP, source archive, and submitted enquiry files are not served publicly.</p>"
      ),
      title: "Privacy and Enquiry Handling | TES Engineering",
      description:
        "How Top Engineering Solutions handles project enquiries, optional private supporting files, and public evidence boundaries.",
      canonicalPath: path,
      status: 200,
    };
  if (path === "/accessibility")
    return {
      html: pageShell(
        "Technical information should remain usable across input methods and capabilities.",
        "TES aims to keep the public site understandable and operable with keyboard, pointer, touch, and assistive technologies.",
        "<p>Interactive project evidence retains static image context, and non-essential motion is reduced when a visitor requests it.</p>"
      ),
      title: "Accessibility Statement | TES Engineering",
      description:
        "Accessibility information for the Top Engineering Solutions public website, project views, technical forms, and 3D fallbacks.",
      canonicalPath: path,
      status: 200,
    };

  const serviceMatch = path.match(/^\/services\/([^/]+)$/);
  if (serviceMatch) {
    const slug = decodeURIComponent(serviceMatch[1]);
    const service = (await listPublishedServices()).find(
      item => item.slug === slug
    );
    if (!service) return unavailable(path);
    const relatedProjects = await listPublishedProjectLinksByServiceSlug(slug);
    const relatedProjectList = relatedProjects
      .map(
        project =>
          `<li><a href="/projects/${encodeURIComponent(project.slug)}">${escapeHtml(project.title)}</a>${project.projectType ? ` — ${escapeHtml(project.projectType)}` : ""}</li>`
      )
      .join("");
    return {
      html: pageShell(
        service.name,
        service.summary,
        `<p>This service is described through verified TES deliverable categories and structured project-service mappings. Project source files remain private.</p>${relatedProjectList ? `<h2>Relevant public projects</h2><ul>${relatedProjectList}</ul>` : ""}`
      ),
      title: `${service.name} | TES Engineering`,
      description: service.summary,
      canonicalPath: path,
      status: 200,
    };
  }

  const projectMatch = path.match(/^\/projects\/([^/]+)$/);
  if (projectMatch) {
    const slug = decodeURIComponent(projectMatch[1]);
    const projects = await publishedProjectPages();
    const project = projects.find(item => item.slug === slug);
    if (project) {
      const outputList = project.outputs
        .map(output => `<li>${escapeHtml(output.caption || output.title)}</li>`)
        .join("");
      const summary = publicProjectSummary(project);
      return {
        html: pageShell(
          project.title,
          summary,
          `<p>Market: ${escapeHtml(project.market)}</p><h2>Selected public project outputs</h2><ul>${outputList}</ul><p>Original PDF, DWG, DXF, IFC, and source archive files are not exposed.</p>`
        ),
        title: `${project.title} | TES Projects`,
        description: summary,
        canonicalPath: path,
        status: 200,
      };
    }
    if (!projects.length)
      return {
        html: pageShell(
          "Project information is temporarily unavailable",
          "The requested TES project record could not be loaded at this time.",
          "<p>Please return to the TES project field and try again later.</p>"
        ),
        title: "Project Information | TES Engineering",
        description: "TES project information is temporarily unavailable.",
        canonicalPath: path,
        status: 200,
        noindex: true,
      };
    return unavailable(path);
  }
  return unavailable(path);
}

export function buildPublicHead(fallback: PublicFallback, origin: string) {
  const canonicalUrl = new URL(fallback.canonicalPath, origin).toString();
  const robots = fallback.noindex ? "noindex,follow" : "index,follow";
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${origin}/#organization`,
        name: "Top Engineering Solutions",
        alternateName: "TES",
        description: DEFAULT_DESCRIPTION,
        areaServed: ["United States", "Australia", "New Zealand", "United Kingdom"],
      },
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        url: origin,
        name: "TES Engineering",
        publisher: { "@id": `${origin}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": canonicalUrl,
        url: canonicalUrl,
        name: fallback.title,
        description: fallback.description,
        isPartOf: { "@id": `${origin}/#website` },
        about: { "@id": `${origin}/#organization` },
      },
    ],
  });
  return `<title>${escapeHtml(fallback.title)}</title><meta name="description" content="${escapeHtml(fallback.description)}"><meta name="robots" content="${robots}"><link rel="canonical" href="${escapeHtml(canonicalUrl)}"><meta property="og:type" content="website"><meta property="og:site_name" content="Top Engineering Solutions"><meta property="og:title" content="${escapeHtml(fallback.title)}"><meta property="og:description" content="${escapeHtml(fallback.description)}"><meta property="og:url" content="${escapeHtml(canonicalUrl)}"><meta name="twitter:card" content="summary"><meta name="twitter:title" content="${escapeHtml(fallback.title)}"><meta name="twitter:description" content="${escapeHtml(fallback.description)}"><script type="application/ld+json">${jsonLd.replace(/</g, "\\u003c")}</script>`;
}
