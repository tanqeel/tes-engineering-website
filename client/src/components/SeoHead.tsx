import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import {
  publicProjectLibraryUrl,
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
    "Structural steel design, 3D modelling and detailing, fabrication and shop drawings, and trade takeoff support from Top Engineering Solutions.",
  canonicalPath: "/",
};

const STATIC_ROUTE_META: Record<string, SeoMeta> = {
  "/": DEFAULT_META,
  "/projects": {
    title: "Projects | TES Engineering",
    description:
      "Explore controlled public project outputs from TES structural steel design, 3D modelling, detailing, fabrication drawings, and takeoff support.",
    canonicalPath: "/projects",
  },
  "/contact": {
    title: "Request a Quote | TES Engineering",
    description:
      "Share a structural steel scope with Top Engineering Solutions through a secure project enquiry path with private supporting-file handling.",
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
      "How Top Engineering Solutions handles project enquiries, optional private supporting files, and public evidence boundaries.",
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
    title: "3D Modeling & Detailing | TES Engineering",
    description:
      "Coordinated steel modeling to support technical visualization, spatial coordination, and detailing workflows.",
    canonicalPath: "/services/3d-modeling",
  },
  "/services/quantity-takeoff-estimation": {
    title: "Full Trade Takeoffs & Cost Estimation | TES Engineering",
    description:
      "Structured steel quantity takeoffs, BOQ and MTO support, and cost-estimation inputs for structural steel scopes.",
    canonicalPath: "/services/quantity-takeoff-estimation",
  },
  "/services/shop-drawing-production": {
    title: "Fabrication & Shop Drawings | TES Engineering",
    description:
      "Clear shop and erection drawing production for structural-steel fabrication and site-coordination workflows.",
    canonicalPath: "/services/shop-drawing-production",
  },
  "/services/ifc-bim-coordination": {
    title: "Model Coordination | TES Engineering",
    description:
      "Structured model coordination context for engineering deliverables, with source model files kept private.",
    canonicalPath: "/services/ifc-bim-coordination",
  },
  "/services/fabrication-ready-output": {
    title: "Fabrication-Ready Output | TES Engineering",
    description:
      "Production-oriented parts, assembly, drawing, and material-list context for downstream structural-steel fabrication workflows.",
    canonicalPath: "/services/fabrication-ready-output",
  },
  "/projects/the-place-tukwila-main": {
    title: "Tukwila Main Frame | TES Projects",
    description:
      "Controlled public structural-frame and fabrication-detail outputs for the Tukwila Main Frame project dossier.",
    canonicalPath: "/projects/the-place-tukwila-main",
  },
  "/projects/paul-mezzanine": {
    title: "Australian Mezzanine Structure | TES Projects",
    description:
      "Controlled public 2D plan, 3D model, and project-output views for the Australian Mezzanine Structure dossier.",
    canonicalPath: "/projects/paul-mezzanine",
  },
};

export function metadataForPath(path: string): SeoMeta {
  if (STATIC_ROUTE_META[path]) return STATIC_ROUTE_META[path];
  return { ...DEFAULT_META, canonicalPath: path, robots: "noindex,follow" };
}

function dynamicProjectMeta(project: PublicLibraryProject): SeoMeta {
  return {
    title: `${project.title} | TES Projects`,
    description: `${project.projectType} project context with selected public TES outputs.`,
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
    void fetch(publicProjectLibraryUrl)
      .then(response => (response.ok ? response.json() : null))
      .then((payload: { projects?: PublicLibraryProject[] } | null) => {
        const project = payload?.projects?.find(item => item.slug === slug);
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
