import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./catalogue", () => ({
  listPublishedProjectLinksByServiceSlug: vi.fn(),
  listPublishedProjects: vi.fn(),
  listPublishedServices: vi.fn(),
}));

vi.mock("./publicProjectRegistry", () => ({ publicProjectSummary: vi.fn() }));

import {
  listPublishedProjectLinksByServiceSlug,
  listPublishedProjects,
  listPublishedServices,
} from "./catalogue";
import { publicProjectSummary } from "./publicProjectRegistry";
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
    vi.mocked(listPublishedProjectLinksByServiceSlug).mockResolvedValue([]);
    vi.mocked(listPublishedProjects).mockResolvedValue([]);
    vi.mocked(listPublishedServices).mockResolvedValue(twelveServices);
    vi.mocked(publicProjectSummary).mockImplementation(
      project => `${project.projectType} project context with selected public TES outputs.`
    );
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
    expect(head).toContain('"@type":"WebSite"');
    expect(head).toContain('"@type":"WebPage"');
    expect(head).toContain('"@id":"https://tes.example/projects/example"');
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
    vi.mocked(listPublishedProjectLinksByServiceSlug).mockResolvedValue([
      {
        slug: "tukwila-main-frame",
        title: "Tukwila Main Frame",
        projectType: "Structural steel",
      },
    ]);
    const fallback = await renderPublicFallback(
      "/services/connection-detailing",
      "https://tes.example"
    );

    expect(fallback.status).toBe(200);
    expect(fallback.title).toBe("Connection Detailing | TES Engineering");
    expect(fallback.html).toContain("Connection support");
    expect(fallback.html).toContain("Relevant public projects");
    expect(fallback.html).toContain("/projects/tukwila-main-frame");
  });

  it("renders every static public page with an indexable response", async () => {
    const routes = ["/", "/contact", "/about", "/process", "/reviews", "/privacy", "/accessibility"];

    for (const route of routes) {
      const fallback = await renderPublicFallback(route, "https://tes.example");
      expect(fallback.status).toBe(200);
      expect(fallback.noindex).toBeUndefined();
      expect(fallback.html).toContain("<h1>");
    }
  });

  it("renders published project URLs and returns noindex fallbacks for missing public records", async () => {
    vi.mocked(listPublishedProjects).mockResolvedValue([
      {
          id: 1,
          slug: "tukwila-main-frame",
          title: "Tukwila Main Frame",
          market: "USA",
          projectType: "Structural steel",
          evidenceSummary: "Public project evidence",
          webReadinessScore: 100,
          featuredRank: 1,
          hero: {
            storageUrl: null,
            altText: null,
            caption: null,
            width: null,
            height: null,
          },
        },
    ]);

    const project = await renderPublicFallback(
      "/projects/tukwila-main-frame",
      "https://tes.example"
    );
    const missing = await renderPublicFallback(
      "/projects/not-published",
      "https://tes.example"
    );

    expect(project.status).toBe(200);
    expect(project.title).toBe("Tukwila Main Frame | TES Projects");
    expect(project.html).toContain("Tukwila Main Frame");
    expect(missing.status).toBe(200);
    expect(missing.noindex).toBe(true);
  });

  it("keeps dynamic project routes non-indexable without a false 404 when project data is unavailable", async () => {
    const fallback = await renderPublicFallback(
      "/projects/tukwila-main-frame",
      "https://tes.example"
    );

    expect(fallback.status).toBe(200);
    expect(fallback.noindex).toBe(true);
  });
});
