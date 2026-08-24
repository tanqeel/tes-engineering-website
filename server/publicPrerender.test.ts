import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./catalogue", () => ({
  listPublishedServices: vi.fn(),
}));

vi.mock("./publicProjectRegistry", () => ({
  loadPublicProjectRegistry: vi.fn(),
  publicProjectSummary: vi.fn(),
}));

import { listPublishedServices } from "./catalogue";
import { loadPublicProjectRegistry } from "./publicProjectRegistry";
import {
  buildPublicHead,
  escapeHtml,
  renderPublicFallback,
} from "./publicPrerender";

const twelveServices = [
  { id: 1, slug: "structural-steel-detailing", name: "Structural Steel Design", summary: "Design support", position: 1 },
  { id: 2, slug: "3d-modeling", name: "3D Steel Modeling & Detailing", summary: "Model support", position: 2 },
  { id: 3, slug: "shop-drawing-production", name: "Steel Detailing & Shop Drawings", summary: "Shop support", position: 3 },
  { id: 4, slug: "fabrication-ready-output", name: "Fabrication Data & CNC Outputs", summary: "Fabrication support", position: 4 },
  { id: 5, slug: "quantity-takeoff-estimation", name: "Quantity Takeoff, BOQ & Material Estimation", summary: "Takeoff support", position: 5 },
  { id: 6, slug: "ifc-bim-coordination", name: "Steel Cost Estimation & Procurement Support", summary: "Cost support", position: 6 },
  { id: 7, slug: "connection-detailing", name: "Connection Detailing", summary: "Connection support", position: 7 },
  { id: 8, slug: "general-arrangement-erection-drawings", name: "General Arrangement & Erection Drawings", summary: "Erection support", position: 8 },
  { id: 9, slug: "fabrication-drawings", name: "Fabrication Drawings", summary: "Drawing support", position: 9 },
  { id: 10, slug: "as-built-drawings", name: "As-Built Drawings", summary: "Record support", position: 10 },
  { id: 11, slug: "bom-material-lists", name: "BOM & Material Lists", summary: "Material support", position: 11 },
  { id: 12, slug: "full-trade-takeoffs", name: "Full Trade Takeoffs", summary: "Trade support", position: 12 },
];

describe("public semantic fallback helpers", () => {
  beforeEach(() => {
    vi.mocked(listPublishedServices).mockResolvedValue(twelveServices);
    vi.mocked(loadPublicProjectRegistry).mockResolvedValue(null);
  });

  it("escapes dynamic metadata and emits one route-specific crawler head", () => {
    const head = buildPublicHead(
      {
        html: "",
        title: "A < B",
        description: "A & B",
        canonicalPath: "/projects/example",
        status: 200,
      },
      "https://tes.example"
    );
    expect(escapeHtml("<script>&")).toBe("&lt;script&gt;&amp;");
    expect(head).toContain("A &lt; B");
    expect(head).toContain("https://tes.example/projects/example");
    expect(head).toContain('"@type":"Organization"');
  });

  it("renders the twelve-service index as a successful public route", async () => {
    const fallback = await renderPublicFallback("/services", "https://tes.example");

    expect(fallback.status).toBe(200);
    expect(fallback.canonicalPath).toBe("/services");
    expect(fallback.html).toContain("Connection Detailing");
    expect(fallback.html).toContain("Full Trade Takeoffs");
    expect(fallback.html.match(/<li>/g)).toHaveLength(12);
  });

  it("renders a newly added service detail as a successful public route", async () => {
    const fallback = await renderPublicFallback(
      "/services/connection-detailing",
      "https://tes.example"
    );

    expect(fallback.status).toBe(200);
    expect(fallback.title).toBe("Connection Detailing | TES Engineering");
    expect(fallback.html).toContain("Connection support");
  });
});
