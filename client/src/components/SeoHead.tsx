import { useEffect } from "react";
import { useLocation } from "wouter";

export type SeoMeta = {
  title: string;
  description: string;
  canonicalPath: string;
  robots?: string;
};

const DEFAULT_META: SeoMeta = {
  title: "TES Engineering | Structural Steel Detail, Model & Fabrication Evidence",
  description: "Evidence-led structural steel detailing, 3D modelling, shop drawings, takeoffs, and fabrication-ready outputs from Top Engineering Solutions.",
  canonicalPath: "/",
};

const STATIC_ROUTE_META: Record<string, SeoMeta> = {
  "/": DEFAULT_META,
  "/projects": {
    title: "Project Evidence Index | TES Engineering",
    description: "Explore reviewed public drawing derivatives from TES structural steel detailing, modelling, and fabrication-support project records.",
    canonicalPath: "/projects",
  },
  "/contact": {
    title: "Start a Secure Project Enquiry | TES Engineering",
    description: "Share a structural steel scope with Top Engineering Solutions through a secure project enquiry path with private supporting-file handling.",
    canonicalPath: "/contact",
  },
  "/services/structural-steel-detailing": {
    title: "Structural Steel Detailing | TES Engineering",
    description: "Drawing-led structural steel detailing for coordination and fabrication workflows, including shop and erection drawing support.",
    canonicalPath: "/services/structural-steel-detailing",
  },
  "/services/3d-modeling": {
    title: "3D Steel Modeling | TES Engineering",
    description: "Coordinated steel modeling to support technical visualization, spatial coordination, and detailing workflows.",
    canonicalPath: "/services/3d-modeling",
  },
  "/services/quantity-takeoff-estimation": {
    title: "Steel Quantity Takeoff & Estimation | TES Engineering",
    description: "Evidence-led steel quantity takeoffs, BOQ and MTO support, and cost-estimation inputs for structural steel scopes.",
    canonicalPath: "/services/quantity-takeoff-estimation",
  },
  "/services/shop-drawing-production": {
    title: "Shop Drawing Production | TES Engineering",
    description: "Clear shop and erection drawing production for structural-steel fabrication and site-coordination workflows.",
    canonicalPath: "/services/shop-drawing-production",
  },
  "/services/ifc-bim-coordination": {
    title: "IFC/BIM Coordination | TES Engineering",
    description: "Structured IFC and BIM coordination context for engineering deliverables, with source model files kept private.",
    canonicalPath: "/services/ifc-bim-coordination",
  },
  "/services/fabrication-ready-output": {
    title: "Fabrication-Ready Output | TES Engineering",
    description: "Production-oriented parts, assembly, drawing, and material-list context for downstream structural-steel fabrication workflows.",
    canonicalPath: "/services/fabrication-ready-output",
  },
  "/projects/the-place-tukwila": {
    title: "The Place Tukwila Project Evidence | TES Engineering",
    description: "Reviewed public drawing derivatives and a controlled 3D steel-frame derivative for The Place Tukwila project record.",
    canonicalPath: "/projects/the-place-tukwila",
  },
  "/projects/fairleigh-street-windsor": {
    title: "11 Fairleigh Street Windsor Project Evidence | TES Engineering",
    description: "Reviewed public structural-frame drawing evidence for the 11 Fairleigh Street Windsor project record.",
    canonicalPath: "/projects/fairleigh-street-windsor",
  },
  "/projects/paul-mezzanine": {
    title: "Paul Mezzanine Project Evidence | TES Engineering",
    description: "Reviewed public mezzanine structural-coordination evidence from the Paul project record.",
    canonicalPath: "/projects/paul-mezzanine",
  },
  "/projects/st-andrews-church-ecc": {
    title: "St Andrews Church ECC Project Evidence | TES Engineering",
    description: "Reviewed public structural drawing evidence for the St Andrews Church ECC project record.",
    canonicalPath: "/projects/st-andrews-church-ecc",
  },
  "/projects/brayse-cerro-coso-community-college": {
    title: "Cerro Coso Community College Baseb Project Evidence | TES Engineering",
    description: "Reviewed public structural-detail drawing evidence for the named BRAYSE Cerro Coso project record.",
    canonicalPath: "/projects/brayse-cerro-coso-community-college",
  },
};

export function metadataForPath(path: string): SeoMeta {
  return STATIC_ROUTE_META[path] || { ...DEFAULT_META, canonicalPath: path, robots: "noindex,follow" };
}

function upsertMeta(selector: string, attribute: "name" | "property", key: string, content: string) {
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

  useEffect(() => {
    const meta = metadataForPath(location);
    document.title = meta.title;
    upsertMeta('meta[name="description"]', "name", "description", meta.description);
    upsertMeta('meta[property="og:title"]', "property", "og:title", meta.title);
    upsertMeta('meta[property="og:description"]', "property", "og:description", meta.description);
    upsertMeta('meta[property="og:type"]', "property", "og:type", "website");
    upsertMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary");
    upsertMeta('meta[name="twitter:title"]', "name", "twitter:title", meta.title);
    upsertMeta('meta[name="twitter:description"]', "name", "twitter:description", meta.description);
    upsertMeta('meta[name="robots"]', "name", "robots", meta.robots || "index,follow");

    const canonicalUrl = new URL(meta.canonicalPath, window.location.origin).toString();
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
    upsertMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);
  }, [location]);

  return null;
}
