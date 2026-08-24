import type { Request } from "express";

type SitemapProject = { slug: string };
type SitemapService = { slug: string };

const TES_PUBLIC_ORIGIN = "https://tesengineeri-nnc99nmy.manus.space";

function xmlEscape(value: string) {
  return value.replace(
    /[<>&'"]/g,
    character =>
      ({
        "<": "&lt;",
        ">": "&gt;",
        "&": "&amp;",
        "'": "&apos;",
        '"': "&quot;",
      })[character] || character
  );
}

export function publicOrigin(req: Request) {
  const forwardedProto = req.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const protocol = forwardedProto === "https" ? "https" : req.protocol;
  const host = req.get("x-forwarded-host")?.split(",")[0]?.trim() || req.get("host");
  if (!host || host.endsWith(".run.app")) return TES_PUBLIC_ORIGIN;
  return `${protocol}://${host}`;
}

export function buildRobots(origin: string) {
  return `User-agent: *
Allow: /
Disallow: /api/
Disallow: /manus-storage/
Disallow: /__manus__/

Sitemap: ${origin}/sitemap.xml
`;
}

export function buildSitemap(
  origin: string,
  services: SitemapService[],
  projects: SitemapProject[]
) {
  const paths = [
    "/",
    "/services",
    "/projects",
    "/process",
    "/about",
    "/reviews",
    "/contact",
    "/privacy",
    "/accessibility",
    ...services.map(service => `/services/${service.slug}`),
    ...projects.map(project => `/projects/${project.slug}`),
  ];
  const urls = Array.from(new Set(paths))
    .map(
      path =>
        `  <url><loc>${xmlEscape(new URL(path, origin).toString())}</loc></url>`
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}
