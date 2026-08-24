export type PublicService = {
  id: number;
  slug: string;
  name: string;
  summary: string;
  position: number;
};

/**
 * Controlled public TES service taxonomy used whenever the optional database
 * catalogue is unavailable. Keep this aligned with the twelve published service
 * routes and the public home-page service order.
 */
export const publicServiceCatalog: readonly PublicService[] = [
  {
    id: 1,
    slug: "structural-steel-detailing",
    name: "Structural Steel Design",
    summary:
      "Structural steel design support shaped around coordinated system information and agreed technical outputs for the next project decision.",
    position: 1,
  },
  {
    id: 2,
    slug: "3d-modeling",
    name: "3D Steel Modeling & Detailing",
    summary:
      "Model-led steel coordination and detailing to help project teams inspect spatial relationships, structural members, and technical decisions before downstream outputs.",
    position: 2,
  },
  {
    id: 3,
    slug: "shop-drawing-production",
    name: "Steel Detailing & Shop Drawings",
    summary:
      "Steel detailing and drawing outputs organized around clear technical communication, approved revisions, and the information fabrication and site teams need to work from.",
    position: 3,
  },
  {
    id: 4,
    slug: "fabrication-ready-output",
    name: "Fabrication Data & CNC Outputs",
    summary:
      "Fabrication-ready data and approved material information organized to support downstream production planning and CNC-oriented workflows.",
    position: 4,
  },
  {
    id: 5,
    slug: "quantity-takeoff-estimation",
    name: "Quantity Takeoff, BOQ & Material Estimation",
    summary:
      "Quantity takeoff and material-estimation support that organizes drawing and model information into structured quantities and material intelligence for steelwork scopes.",
    position: 5,
  },
  {
    id: 6,
    slug: "ifc-bim-coordination",
    name: "Steel Cost Estimation & Procurement Support",
    summary:
      "Steel cost-estimation and procurement support that brings quantity, material, and scope information into a clear decision-making context.",
    position: 6,
  },
  {
    id: 7,
    slug: "connection-detailing",
    name: "Connection Detailing",
    summary:
      "Connection-detailing support organized around the members, plates, bolts, welds, and coordinated information that define how steel components come together.",
    position: 7,
  },
  {
    id: 8,
    slug: "general-arrangement-erection-drawings",
    name: "General Arrangement & Erection Drawings",
    summary:
      "General-arrangement and erection drawing support that communicates layout, assembly relationships, references, and agreed steelwork information for site coordination.",
    position: 8,
  },
  {
    id: 9,
    slug: "fabrication-drawings",
    name: "Fabrication Drawings",
    summary:
      "Fabrication drawing support that organizes part, assembly, material, and connection context into clear outputs for production review.",
    position: 9,
  },
  {
    id: 10,
    slug: "as-built-drawings",
    name: "As-Built Drawings",
    summary:
      "As-built drawing support that updates agreed technical records to reflect supplied completed-condition information for steelwork documentation.",
    position: 10,
  },
  {
    id: 11,
    slug: "bom-material-lists",
    name: "BOM & Material Lists",
    summary:
      "Bill-of-material and material-list support that turns agreed drawing or model information into organized steelwork material records.",
    position: 11,
  },
  {
    id: 12,
    slug: "full-trade-takeoffs",
    name: "Full Trade Takeoffs",
    summary:
      "Full trade takeoff support that organizes agreed steelwork quantities into structured, reviewable information for estimating and scope decisions.",
    position: 12,
  },
] as const;
