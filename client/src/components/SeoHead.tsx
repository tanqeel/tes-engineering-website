import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import {
  loadPublicProjectLibrary,
  publicProjectDisplayTitle,
  publicProjectSummary,
  type PublicLibraryProject,
} from "@/lib/publicProjectLibrary";

export type SeoMeta = {
  title: string;
  description: string;
  canonicalPath: string;
  robots?: string;
};

const DEFAULT_META: SeoMeta = {
  title: "TES Engineering | Structural Steel Design, Modelling & Drawings",
  description:
    "Structural steel design, 3D steel modeling and detailing, shop drawings, fabrication data, material estimation, and procurement support from Top Engineering Solutions.",
  canonicalPath: "/",
};

const STATIC_ROUTE_META: Record<string, SeoMeta> = {
  "/": DEFAULT_META,
  "/services": {
    title: "Services | TES Engineering",
    description:
      "Explore the twelve TES structural steel services, including design, modelling, detailing, fabrication data, quantity information, and project support.",
    canonicalPath: "/services",
  },
  "/projects": {
    title: "Projects | TES Engineering",
    description:
      "Explore controlled public project outputs from TES structural steel design, 3D modelling, detailing, fabrication drawings, and takeoff support.",
    canonicalPath: "/projects",
  },
  "/contact": {
    title: "Request a Quote | TES Engineering",
    description:
      "Share a structural steel project message with Top Engineering Solutions through a clear, secure enquiry path.",
    canonicalPath: "/contact",
  },
  "/about": {
    title: "About TES | Top Engineering Solutions",
    description:
      "Learn about Top Engineering Solutions and its structural steel design, modelling, detailing, drawing, and takeoff capabilities.",
    canonicalPath: "/about",
  },
  "/process": {
    title: "Our Process | TES Engineering",
    description:
      "Explore the TES engineering workflow from project inputs to model context, detailing, drawings, quantities, and delivery.",
    canonicalPath: "/process",
  },
  "/reviews": {
    title: "Client Reviews | TES Engineering",
    description:
      "Read approved client perspectives on TES structural steel detailing, shop drawings, coordination, and fabrication support.",
    canonicalPath: "/reviews",
  },
  "/privacy": {
    title: "Privacy and Enquiry Handling | TES Engineering",
    description:
      "How Top Engineering Solutions handles project enquiries and protects the public evidence boundary.",
    canonicalPath: "/privacy",
  },
  "/accessibility": {
    title: "Accessibility Statement | TES Engineering",
    description:
      "Accessibility information for the Top Engineering Solutions public website, project views, technical forms, and 3D fallbacks.",
    canonicalPath: "/accessibility",
  },
  "/services/structural-steel-detailing": {
    title: "Structural Steel Design | TES Engineering",
    description:
      "Structural steel design context and coordinated technical detail for clear, buildable project delivery.",
    canonicalPath: "/services/structural-steel-detailing",
  },
  "/services/3d-modeling": {
    title: "3D Steel Modeling & Detailing | TES Engineering",
    description:
      "Coordinated steel modeling to support technical visualization, spatial coordination, and detailing workflows.",
    canonicalPath: "/services/3d-modeling",
  },
  "/services/quantity-takeoff-estimation": {
    title: "Quantity Takeoff, BOQ & Material Estimation | TES Engineering",
    description:
      "Steel quantity takeoffs, BOQ, MTO, BOM, material lists, full trade takeoffs, and material-estimation support.",
    canonicalPath: "/services/quantity-takeoff-estimation",
  },
  "/services/shop-drawing-production": {
    title: "Steel Detailing & Shop Drawings | TES Engineering",
    description:
      "Steel detailing, shop drawings, erection drawings, connection detailing, and as-built drawing support for steelwork scopes.",
    canonicalPath: "/services/shop-drawing-production",
  },
  "/services/ifc-bim-coordination": {
    title: "Steel Cost Estimation & Procurement Support | TES Engineering",
    description:
      "Steel cost-estimation, estimation support, and procurement-support context for structural steel scopes.",
    canonicalPath: "/services/ifc-bim-coordination",
  },
  "/services/fabrication-ready-output": {
    title: "Fabrication Data & CNC Outputs | TES Engineering",
    description:
      "CNC and NC file support, fabrication-ready data, material information, and approved production outputs for steelwork scopes.",
    canonicalPath: "/services/fabrication-ready-output",
  },
  "/services/connection-detailing": {
    title: "Connection Detailing | TES Engineering",
    description:
      "Steel connection detailing support for coordinated members, plates, bolts, welds, and technical review outputs.",
    canonicalPath: "/services/connection-detailing",
  },
  "/services/general-arrangement-erection-drawings": {
    title: "General Arrangement & Erection Drawings | TES Engineering",
    description:
      "General arrangement, layout, and erection drawing support for clear steelwork coordination and site information.",
    canonicalPath: "/services/general-arrangement-erection-drawings",
  },
  "/services/fabrication-drawings": {
    title: "Fabrication Drawings | TES Engineering",
    description:
      "Fabrication drawing support for parts, assemblies, material references, and approved production information.",
    canonicalPath: "/services/fabrication-drawings",
  },
  "/services/as-built-drawings": {
    title: "As-Built Drawings | TES Engineering",
    description:
      "As-built drawing support for agreed completed-condition records and updated steelwork documentation.",
    canonicalPath: "/services/as-built-drawings",
  },
  "/services/bom-material-lists": {
    title: "BOM & Material Lists | TES Engineering",
    description:
      "Bill-of-material and material-list support for organized steelwork records, review, and planning workflows.",
    canonicalPath: "/services/bom-material-lists",
  },
  "/services/full-trade-takeoffs": {
    title: "Full Trade Takeoffs | TES Engineering",
    description:
      "Full trade takeoff support for structured steelwork quantities, scope review, and estimating inputs.",
    canonicalPath: "/services/full-trade-takeoffs",
  },
};

export function metadataForPath(path: string): SeoMeta {
  if (STATIC_ROUTE_META[path]) return STATIC_ROUTE_META[path];
  return { ...DEFAULT_META, canonicalPath: path, robots: "noindex,follow" };
}

export function dynamicProjectMeta(project: PublicLibraryProject): SeoMeta {
  return {
    title: `${publicProjectDisplayTitle(project)} | TES Projects`,
    description: publicProjectSummary(project),
    canonicalPath: `/projects/${project.slug}`,
  };
}

function upsertMeta(
  selector: string,
  attribute: "name" | "property",
  key: string,
  content: string
) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

export default function SeoHead() {
  const [location] = useLocation();
  const [projectMeta, setProjectMeta] = useState<SeoMeta | null>(null);

  useEffect(() => {
    if (!location.startsWith("/projects/") || STATIC_ROUTE_META[location]) {
      setProjectMeta(null);
      return;
    }
    const slug = location.split("/").filter(Boolean).at(-1);
    let active = true;
    void loadPublicProjectLibrary()
      .then(library => {
        const project = library.projects.find(item => item.slug === slug);
        if (active)
          setProjectMeta(project ? dynamicProjectMeta(project) : null);
      })
      .catch(() => {
        if (active) setProjectMeta(null);
      });
    return () => {
      active = false;
    };
  }, [location]);

  useEffect(() => {
    const meta = projectMeta || metadataForPath(location);
    document.title = meta.title;
    upsertMeta(
      'meta[name="description"]',
      "name",
      "description",
      meta.description
    );
    upsertMeta('meta[property="og:title"]', "property", "og:title", meta.title);
    upsertMeta(
      'meta[property="og:description"]',
      "property",
      "og:description",
      meta.description
    );
    upsertMeta('meta[property="og:type"]', "property", "og:type", "website");
    upsertMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary");
    upsertMeta(
      'meta[name="twitter:title"]',
      "name",
      "twitter:title",
      meta.title
    );
    upsertMeta(
      'meta[name="twitter:description"]',
      "name",
      "twitter:description",
      meta.description
    );
    upsertMeta(
      'meta[name="robots"]',
      "name",
      "robots",
      meta.robots || "index,follow"
    );
    const canonicalUrl = new URL(
      meta.canonicalPath,
      window.location.origin
    ).toString();
    let canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
    upsertMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);
  }, [location, projectMeta]);
  return null;
}
