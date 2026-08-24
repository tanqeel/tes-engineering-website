export type CapabilityVisual = {
  imageUrl: string;
  title: string;
  description: string;
  alt: string;
};

export const capabilityVisuals: Record<string, CapabilityVisual> = {
  "structural-steel-detailing": {
    imageUrl: "/manus-storage/tes-service-structural-design_dce4ee17.jpg",
    title: "Structural design context",
    description:
      "A composed structural-frame view that communicates how system, member, and connection decisions come together before downstream outputs.",
    alt: "Original structural steel design capability visual with a coordinated steel frame and technical grid context.",
  },
  "3d-modeling": {
    imageUrl: "/manus-storage/tes-service-3d-modeling_474ac772.jpg",
    title: "Model and detailing context",
    description:
      "A spatial model view that communicates coordinated members, key connections, and the dimensional relationships reviewed through model-led detailing.",
    alt: "Original 3D steel modelling and detailing capability visual with coordinated structural members.",
  },
  "shop-drawing-production": {
    imageUrl: "/manus-storage/tes-service-shop-drawings_c7ae4c1c.jpg",
    title: "Detail and drawing context",
    description:
      "A connection-detail study that communicates the relationship between drawing information, fabricated components, and technical review.",
    alt: "Original steel detailing and shop-drawing capability visual with connection and drafting context.",
  },
  "fabrication-ready-output": {
    imageUrl: "/manus-storage/tes-service-fabrication-cnc_3da0356b.jpg",
    title: "Fabrication data context",
    description:
      "A material and connection study that communicates the precision, sequencing, and production-readiness behind fabrication-oriented outputs.",
    alt: "Original fabrication data and CNC output capability visual with steel plates and connection details.",
  },
  "quantity-takeoff-estimation": {
    imageUrl: "/manus-storage/tes-service-quantity-estimation_5437f4df.jpg",
    title: "Quantity and material context",
    description:
      "A measured structural composition that communicates how steel information can be organized into quantity, BOQ, and material-estimation context.",
    alt: "Original quantity takeoff and material estimation capability visual with an isometric steel frame and measurement grid.",
  },
  "ifc-bim-coordination": {
    imageUrl: "/manus-storage/tes-service-cost-procurement_045de722.jpg",
    title: "Cost and procurement context",
    description:
      "A material-planning composition that communicates how scope, steel components, and technical information can support cost and procurement decisions.",
    alt: "Original steel cost estimation and procurement support capability visual with arranged steel material components.",
  },
  "connection-detailing": {
    imageUrl: "/manus-storage/tes-service-shop-drawings_c7ae4c1c.jpg",
    title: "Connection-detailing context",
    description:
      "An approved connection-detail study used to communicate the relationship between member geometry, connection information, and technical review.",
    alt: "Original TES steel connection-detailing capability visual with a connection and drafting context.",
  },
  "general-arrangement-erection-drawings": {
    imageUrl: "/manus-storage/tes-service-shop-drawings_c7ae4c1c.jpg",
    title: "Arrangement and erection context",
    description:
      "An approved drawing-context study used to communicate how layout, member references, and erection information are organized for review.",
    alt: "Original TES drawing capability visual used for general arrangement and erection drawing context.",
  },
  "fabrication-drawings": {
    imageUrl: "/manus-storage/tes-service-fabrication-cnc_3da0356b.jpg",
    title: "Fabrication drawing context",
    description:
      "An approved fabrication-oriented study used to communicate the part, assembly, and production information behind drawing outputs.",
    alt: "Original TES fabrication capability visual used for fabrication drawing context.",
  },
  "as-built-drawings": {
    imageUrl: "/manus-storage/tes-service-shop-drawings_c7ae4c1c.jpg",
    title: "As-built documentation context",
    description:
      "An approved drawing-context study used to communicate how agreed completed-condition information is organized into updated records.",
    alt: "Original TES drawing capability visual used for as-built drawing documentation context.",
  },
  "bom-material-lists": {
    imageUrl: "/manus-storage/tes-service-quantity-estimation_5437f4df.jpg",
    title: "BOM and material-list context",
    description:
      "An approved quantity-and-material study used to communicate how steel information is structured into bill-of-material and list outputs.",
    alt: "Original TES quantity capability visual used for BOM and material-list context.",
  },
  "full-trade-takeoffs": {
    imageUrl: "/manus-storage/tes-service-quantity-estimation_5437f4df.jpg",
    title: "Full trade takeoff context",
    description:
      "An approved quantity-and-material study used to communicate full-scope measurement and structured takeoff information.",
    alt: "Original TES quantity capability visual used for full trade takeoff context.",
  },
};

const fallbackVisual = capabilityVisuals["structural-steel-detailing"];

export function getCapabilityVisual(serviceSlug: string) {
  return capabilityVisuals[serviceSlug];
}

export function getProjectCapabilityVisual(serviceSlugs: string[]) {
  return serviceSlugs.map(getCapabilityVisual).find(Boolean) ?? fallbackVisual;
}
