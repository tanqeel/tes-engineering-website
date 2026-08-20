# TES final production-readiness record

**Validation date:** 20 August 2026  
**Scope:** Evidence-led public TES website redesign and production package.

## Verified outcomes

| Area                    | Result | Evidence                                                                                                                                                                                  |
| ----------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source formatting       | Passed | `pnpm exec prettier --check .` completed with all matched files using Prettier style.                                                                                                     |
| Static types            | Passed | `pnpm check` completed successfully.                                                                                                                                                      |
| Unit and contract tests | Passed | `pnpm test -- --run` completed with **15 test files and 25 tests passing**.                                                                                                               |
| Production build        | Passed | `NODE_OPTIONS=--max-old-space-size=896 pnpm build` completed successfully.                                                                                                                |
| Production smoke routes | Passed | `/`, `/projects/paul-mezzanine`, `/robots.txt`, and `/sitemap.xml` returned 200; an unpublished-project route returned 404.                                                               |
| Security headers        | Passed | The smoke response included `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, strict referrer policy, and a restrictive permissions policy.                                     |
| Desktop visual review   | Passed | Homepage, project field, flagship dossier, service page, and contact page captured at 1440 × 900.                                                                                         |
| Mobile visual review    | Passed | The same core routes captured at 375 × 812.                                                                                                                                               |
| Direct navigation       | Passed | Homepage, projects, Paul Mezzanine, Structural Steel Design, and Contact routes loaded directly with their expected title and primary heading. See `post-redesign-direct-route-notes.md`. |
| Keyboard spot check     | Passed | On the direct-loaded Paul Mezzanine dossier, visible focus advanced from the TES home link to Services by keyboard-only Tab traversal.                                                    |

## Public-boundary confirmation

The flagship dossier exposed its verified public-project boundary in the browser. The page displays only approved, public-safe derivatives and does not expose source DWG, DXF, IFC, PDFs, archives, private client names, or address-led metadata. The existing model, no-WebGL, reduced-motion, keyboard, security, crawler, and project/service-navigation regression artifacts remain part of the validation folder.

## Deployment considerations and known limitations

The production bundle currently produces a size warning for the main JavaScript bundle and the lazily loaded structural-model viewer. The viewer is already deferred until needed, but further chunking or asset simplification may be considered as project media grows.

Analytics is **intentionally not configured** in this version: no analytics vendor, tracking endpoint, or cookie-consent workflow is enabled. The platform’s analytics environment variables remain unused until TES selects and approves an analytics provider and consent approach.

Before publishing, TES should verify the displayed contact email spelling (`topengineeringsolutions25@gamil.com`), approve or reject demo videos two and three for public use, decide whether to add advanced desktop pointer interactions, configure analytics if wanted, and complete a private GitHub source-control handoff that excludes raw archive material, private files, and secrets.
