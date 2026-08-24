import express, { type Express } from "express";
import fs from "fs";
import { type Server } from "http";
import { nanoid } from "nanoid";
import path from "path";
import { createServer as createViteServer } from "vite";
import viteConfig from "../../vite.config";
import { buildPublicHead, renderPublicFallback } from "../publicPrerender";
import { isCrawlerRequest, publicAppShell } from "../publicHtml";
import { publicOrigin } from "../seo";

export async function setupVite(app: Express, server: Server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true as const,
  };

  const vite = await createViteServer({
    ...viteConfig,
    configFile: false,
    server: serverOptions,
    appType: "custom",
  });

  app.use(vite.middlewares);
  app.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    const pathname = new URL(url, "http://localhost").pathname;

    try {
      const clientTemplate = path.resolve(
        import.meta.dirname,
        "../..",
        "client",
        "index.html"
      );

      // always reload the index.html file from disk incase it changes
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const fallback = await renderPublicFallback(pathname, publicOrigin(req));
      const appHtml = isCrawlerRequest(req.get("user-agent"))
        ? fallback.html
        : publicAppShell();
      template = template.replace(
        "<!--app-head-->",
        buildPublicHead(fallback, publicOrigin(req))
      );
      template = template.replace("<!--app-html-->", appHtml);
      const page = await vite.transformIndexHtml(url, template);
      res.status(fallback.status).set({
        "Content-Type": "text/html",
        "Cache-Control": "no-cache",
        ...(fallback.noindex ? { "X-Robots-Tag": "noindex, follow" } : {}),
      }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e as Error);
      next(e);
    }
  });
}

export function serveStatic(app: Express) {
  const distPath =
    process.env.NODE_ENV === "development"
      ? path.resolve(import.meta.dirname, "../..", "dist", "public")
      : path.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    console.error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }

  const renderFallback = async (req: express.Request, res: express.Response, next: express.NextFunction) => {
    try {
      const template = await fs.promises.readFile(
        path.resolve(distPath, "index.html"),
        "utf-8"
      );
      const pathname = new URL(req.originalUrl, "http://localhost").pathname;
      const fallback = await renderPublicFallback(pathname, publicOrigin(req));
      const appHtml = isCrawlerRequest(req.get("user-agent"))
        ? fallback.html
        : publicAppShell();
      const page = template
        .replace(
          "<!--app-head-->",
          buildPublicHead(fallback, publicOrigin(req))
        )
        .replace("<!--app-html-->", appHtml);
      res.status(fallback.status).set({
        "Content-Type": "text/html",
        "Cache-Control": "no-cache",
        ...(fallback.noindex ? { "X-Robots-Tag": "noindex, follow" } : {}),
      }).end(page);
    } catch (error) {
      next(error);
    }
  };

  // The services index is a public route, not a directory listing. Serve its
  // app shell before static middleware so direct navigation cannot be treated
  // as a missing static path by a proxy layer.
  app.get(["/services", "/services/"], renderFallback);
  app.use(express.static(distPath, { index: false, redirect: false }));

  // fall through to index.html if the file doesn't exist
  app.use("*", renderFallback);
}
