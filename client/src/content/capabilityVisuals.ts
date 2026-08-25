export type CapabilityVisual = {
  imageUrl: string;
  title: string;
  description: string;
  alt: string;
};

export const capabilityVisuals: Record<string, CapabilityVisual> = {
  "structural-steel-detailing": {
    imageUrl: "/manus-storage/tes-service-structural-design-v2_dca9f5cf.jpg",
    title: "Structural design context",
    description:
      "A coordinated steel frame with visible beams, columns, bracing, and connection geometry that communicates the design decisions behind buildable structural systems.",
    alt: "Structural steel frame with beams, columns, bracing, and technical grid lines representing structural steel design.",
  },
  "3d-modeling": {
    imageUrl: "/manus-storage/tes-service-3d-modeling-v2_8e9f7453.jpg",
    title: "Model and detailing context",
    description:
      "A spatial BIM steel model with coordinated members, connection nodes, and dimensional relationships reviewed through model-led detailing.",
    alt: "Three-dimensional BIM model of coordinated steel beams, columns, braces, and connection nodes representing 3D steel modelling and detailing.",
  },
  "shop-drawing-production": {
    imageUrl: "/manus-storage/tes-service-shop-drawings-v2_d663cacb.jpg",
    title: "Detail and drawing context",
    description:
      "A close connection study with gusset plates, bolts, weld edges, and drafting geometry that communicates how shop-drawing information supports fabrication.",
    alt: "Detailed steel connection with gusset plate, bolts, weld edges, and drafting geometry representing steel shop drawings.",
  },
  "fabrication-ready-output": {
    imageUrl: "/manus-storage/tes-service-fabrication-cnc-v2_d6b219dd.jpg",
    title: "Fabrication data context",
    description:
      "A CNC steel-cutting workstation with a clamped plate, precision cut path, and finished openings that communicates production-ready fabrication output.",
    alt: "CNC machine cutting a clamped steel plate with precision holes and sparks representing fabrication data and CNC outputs.",
  },
  "quantity-takeoff-estimation": {
    imageUrl: "/manus-storage/tes-service-quantity-estimation-v2_20efe1d3.jpg",
    title: "Quantity and material context",
    description:
      "Organized steel sections, plates, fasteners, and measurement paths that communicate quantity takeoff, BOQ, MTO, and material-estimation work.",
    alt: "Organized structural steel sections, plates, fasteners, and measurement guides representing quantity takeoff and material estimation.",
  },
  "ifc-bim-coordination": {
    imageUrl: "/manus-storage/tes-service-bim-coordination-v2_3dbcb90f.jpg",
    title: "Cost and procurement context",
    description:
      "A coordinated steel-and-services model that connects structural scope with the material and procurement decisions needed for controlled project delivery.",
    alt: "Coordinated BIM view of a steel frame, ventilation ducts, pipes, and cable trays representing IFC and BIM coordination.",
  },
  "connection-detailing": {
    imageUrl: "/manus-storage/tes-service-connection-detailing-v2_0edda83e.jpg",
    title: "Connection-detailing context",
    description:
      "An exploded beam-to-column connection with plates, bolts, welds, and alignment guides that communicates fabrication-ready connection decisions.",
    alt: "Exploded structural steel beam-to-column connection with plates, bolts, welds, and alignment guides representing connection detailing.",
  },
  "general-arrangement-erection-drawings": {
    imageUrl: "/manus-storage/tes-service-ga-erection-v2_b5394232.jpg",
    title: "Arrangement and erection context",
    description:
      "A steel-frame erection sequence with a lifted member, grid axes, elevation context, and assembly guides that communicates GA drawing coordination.",
    alt: "Steel building frame with a lifted beam, grid axes, elevation guides, and assembly markers representing general arrangement and erection drawings.",
  },
  "fabrication-drawings": {
    imageUrl: "/manus-storage/tes-service-fabrication-drawings-v2_b5475612.jpg",
    title: "Fabrication drawing context",
    description:
      "A steel assembly beside detailed profile, plate, bolt-pattern, and section-view drafting that communicates practical fabrication drawing review.",
    alt: "Steel assembly beside detailed profile, plate outline, bolt pattern, and section-view drafting representing fabrication drawings.",
  },
  "as-built-drawings": {
    imageUrl: "/manus-storage/tes-service-as-built-v2_1b499729.jpg",
    title: "As-built documentation context",
    description:
      "An installed steel frame captured with survey equipment and point-cloud references that communicates completed-condition documentation for project records.",
    alt: "Installed steel frame with survey scanner and point-cloud reference markers representing as-built drawing documentation.",
  },
  "bom-material-lists": {
    imageUrl: "/manus-storage/tes-service-bom-material-lists-v2_850e252a.jpg",
    title: "BOM and material-list context",
    description:
      "Separated steel members, plates, bolts, tags, and organized inventory rows that communicate structured bill-of-material and material-list outputs.",
    alt: "Organized steel members, plates, bolts, tags, and inventory rows representing BOM and material lists.",
  },
  "full-trade-takeoffs": {
    imageUrl: "/manus-storage/tes-service-full-trade-takeoffs-v2_49ab592f.jpg",
    title: "Full trade takeoff context",
    description:
      "A wide steel scope with grouped members, plates, bolts, and connected measurement paths that communicates complete trade takeoff support.",
    alt: "Wide isometric steel scope with grouped beams, columns, plates, bolts, and measurement paths representing full trade takeoffs.",
  },
};

const fallbackVisual = capabilityVisuals["structural-steel-detailing"];

export function getCapabilityVisual(serviceSlug: string) {
  return capabilityVisuals[serviceSlug];
}

export function getProjectCapabilityVisual(serviceSlugs: string[]) {
  return serviceSlugs.map(getCapabilityVisual).find(Boolean) ?? fallbackVisual;
}
