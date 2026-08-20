# TES Engineering Website — Production Implementation Plan

## Goal

Build an **original, premium, engineering-focused TES website** that uses the approved client archive as the source of truth. The experience will convert real project evidence—technical drawings, model-derived views, detailing outputs, takeoffs, revision artifacts, and selected optimized 3D models—into a fast, accessible, conversion-focused public website. It will not copy reference sites, expose raw source files, or publish unsupported claims.

> **Working principle:** every publishable item follows the path **Real → Verified → Approved → Public**. The archive establishes evidence of TES deliverables; it does not establish project outcomes, customer endorsements, certifications, or metrics unless those details are separately verified.

## Confirmed Foundations

| Area                   | Decision                                                                                                                                                                                                                                                                                                                       |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Application foundation | Continue with the initialized `tes-engineering-website` React 19, TypeScript, Vite, Tailwind 4, Express, tRPC, Drizzle, and Manus OAuth-ready project. The existing full-stack template is the active production foundation; no migration to a different framework is needed.                                                  |
| Content source         | The approved client ZIP archive, its 55 audited roots, the complete asset catalog, the service-to-project matrix, and the duplicate-aware IFC ranking.                                                                                                                                                                         |
| Content selection      | Use the entire archive as a searchable evidence library while curating high-evidence derivatives for public pages. All relevant material is eligible; raw or unsuitable sources remain private.                                                                                                                                |
| Visual direction       | Establish an original technical-editorial system: precision-led typography, steel/graphite neutrals, controlled high-contrast accents, spacious technical composition, art-directed model/drawing crops, and disciplined motion. Exact palette, type pairing, and visual tokens will be formalized before page implementation. |
| Responsive strategy    | Desktop-first art direction, with deliberately recomposed tablet and mobile experiences. Desktop receives richer spatial storytelling; mobile preserves hierarchy, conversion, and accessibility without merely shrinking the desktop composition.                                                                             |
| 3D strategy            | Convert selected IFC sources to optimized, web-safe GLB/GLTF derivatives outside the app. Begin with 3–5 high-evidence models; never serve raw IFC, DWG, DXF, database, backup, or log files to visitors.                                                                                                                      |
| Evidence control       | Store asset provenance, source root, publication status, redaction decision, derivative location, alt text, and usage scope. The system must make it possible to remove a public asset without deleting the source.                                                                                                            |

## Source-Evidence Strategy

The project archive contains 55 roots, 41 roots with representative PDF visual review, 62 IFC exports, and 57 unique IFC source models after duplicate detection. The public site will not attempt to display every raw file. Instead, it will organize all relevant material into four connected evidence pools: a complete project index, curated case-study dossiers, service-specific proof, and a controlled 3D model library.

| Evidence pool     | Source material                                                                                                                                                | Public treatment                                                                                                                             |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Project index     | All externally usable project roots with verified titles, market, service tags, and capability summary                                                         | Filterable project cards and concise evidence labels; no invented outcomes                                                                   |
| Featured dossiers | High-readiness roots such as BRAYSE, The Place Tukwila, NZ-Client / St Andrews, D-Tunstall, 7528 W. North Ave, Brenton Ferrier, Paul, and other selected roots | Long-form project narratives limited to verified context, selected drawings, process evidence, comparison modules, and optional model viewer |
| Service evidence  | Shop drawings, GA drawings, fabrication outputs, assemblies, marking plans, parts sheets, estimates, IFC, and DXF evidence mapped to six TES services          | Curated evidence strips and technical explanations linked to the relevant service page                                                       |
| Model library     | The 57 unique IFC source models, ranked for structural richness, size, and root readiness                                                                      | A small initial set of optimized GLB/GLTF interactive models, with static poster/SVG/2D fallbacks and a documented expansion queue           |

## Public Information Architecture

The route map below is a production content model, not a copied reference-site structure. It provides a clear visitor path from understanding TES to evaluating evidence and requesting contact.

| Route                                  | Primary purpose                                                                        | Verified content and interaction scope                                                                                                                  |
| -------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                                    | Explain TES, establish technical credibility, guide visitors to services and real work | Premium hero, evidence-led service preview, selected project/model evidence, process summary, trust language without unverified claims, conversion CTAs |
| `/services`                            | Present TES capabilities as clear offers                                               | Six evidence-backed service cards and links to detail pages                                                                                             |
| `/services/:slug`                      | Explain one capability in depth                                                        | Service introduction, process, deliverable types, selected drawings/models/takeoff evidence, project links, quote CTA                                   |
| `/projects`                            | Provide a browsable evidence library                                                   | Responsive filters for market, project type, service, evidence format, and viewer availability; cards render from structured content data               |
| `/projects/:slug`                      | Present a curated project dossier                                                      | Verified context, TES deliverables, selected technical visuals, model/drawing/takeoff sequence, permitted comparisons, related service links, quote CTA |
| `/capabilities`                        | Explain the 2D-to-3D and fabrication-ready production system                           | Diagrammatic process, output taxonomy, selected technical evidence, controlled model previews                                                           |
| `/method`                              | Explain the TES workflow                                                               | Requirements → model → detail → drawings → fabrication/estimation-ready delivery, using only verified output labels                                     |
| `/about`                               | Present verified leadership and operating approach                                     | Leadership information only when approved, evidence standards, markets served only when confirmed                                                       |
| `/request-a-quote`                     | Convert qualified enquiries safely                                                     | React Hook Form + Zod fields, consent, clear response expectation, optional secure supporting-file upload after storage rules are configured            |
| `/contact`                             | Offer direct contact channels                                                          | Approved email, phone/WhatsApp, location/service-area facts, and linked social profiles only when verified                                              |
| `/privacy`, `/terms`, `/accessibility` | Meet legal and trust needs                                                             | Approved legal content, privacy commitments, and accessibility statement                                                                                |

## Mandatory Pre-Build Discovery and Direction Gate

The production blueprint remains **planning-only** until the following discovery work is complete, documented, and explicitly approved by the user. No visual system, route composition, database schema, asset extraction, public derivative, storage upload, 3D conversion, or website code will be created before this gate is cleared.

| Required pre-build decision        | Required proof of completion                                                                                                                             | Approval required |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| Complete source-library review     | Full 55-root project register, evidence inventory, visual-review register, no-PDF register, and nested-project map                                       | Yes               |
| Project and asset mapping          | Complete project-to-service matrix, asset-use classification, readiness scoring, and before/after evidence map                                           | Yes               |
| 3D/model assessment                | Duplicate-aware IFC review, unique-model ranking, and documented derivative/fallback feasibility                                                         | Yes               |
| Final visual and content selection | Curated publishable asset shortlist, selected initial project dossiers, service evidence pools, caption/alt-text direction, and exclusion/redaction list | Yes               |
| Final experience architecture      | Approved original visual direction, page hierarchy, conversion flows, responsive composition rules, motion principles, and 3D/2D interaction priority    | Yes               |

The archive audit has produced the evidence foundation for the first three rows. The remaining selection and final experience-direction decision pack must be completed and signed off before implementation begins. This document must not be interpreted as an authorization to bypass that approval.

## Implementation Phases — Start Only After Pre-Build Approval

### Phase 1 — Architecture Decision Record and Content Governance

Create the production ADR, component/state inventory, final content schema, source-to-public workflow, asset provenance fields, redaction checklist, model-conversion checklist, and route/content map. Establish the content status taxonomy: `internal`, `selected`, `derived`, `review-ready`, `published`, and `withdrawn`.

This phase will convert the completed discovery findings into a structured curation backlog. It will not infer project outcomes, testimonials, certifications, client approvals, or performance statistics. It will identify the initial featured project set and a broader project-index set from the full archive.

### Phase 2 — Public Asset Pipeline and Content Data

Build a controlled external asset workspace outside the web project. Extract only selected source documents and model files; create redacted, cropped, optimized web derivatives; generate meaningful alt text and captions; and upload only approved derivatives to managed storage. Keep original ZIP content and source CAD/IFC files outside public storage.

Create Drizzle tables and seed data for services, projects, project evidence, media assets, 3D model manifests, quote requests, consent records, and publication state. Apply migrations through the prescribed migration workflow. Add typed database helpers and public tRPC read procedures, plus protected editorial procedures only if a project content-management surface is included in the first release.

### Phase 3 — Design System and Responsive Interaction Contract

Implement the original visual system before composing full pages. Define color tokens, typography, grid, spacing, radius, elevation, responsive breakpoints, focus styles, fluid type scale, icon treatment, visual crop rules, and motion tokens. Establish a motion contract for hover, touch, keyboard, page transition, scroll-story, sticky/pinned states, loading, error, and reduced-motion behavior.

Create reusable primitives for the public shell, responsive navigation, section headers, evidence cards, service cards, project filters, technical drawing viewport, comparison module, quote CTA, forms, modal/lightbox, status/loading states, and accessibility-first interactive controls.

### Phase 4 — Evidence-Led Vertical Slice

Build one representative vertical slice first: a real featured project dossier connected to seeded data, selected optimized drawing derivatives, an accessible project-evidence gallery, an optional lightweight model preview with fallback, related service links, and a working quote conversion path.

The first slice will validate the complete path from archive source → public derivative → structured record → browser experience → secure enquiry. It will be tested across desktop, tablet, and mobile before the remaining project and service routes are expanded.

### Phase 5 — Full Public Experience

Implement the homepage, service index and detail pages, project index, selected project dossiers, capabilities page, method page, verified leadership/about content, contact, legal, and accessibility pages. Use the full approved source library where relevant: the project index and service evidence pools can be broad, while case-study pages remain curated for readability and quality.

Use progressive enhancement for rich experiences. Add purposeful scroll-driven narrative sequences, parallax only where it clarifies depth or process, keyboard-safe comparison sliders, drawing/asset lightboxes, optional custom cursor behavior only for fine pointers, and responsive alternatives for touch devices.

### Phase 6 — 3D Model Experiences and 2D Technical Interaction

Convert the first 3–5 prioritized source IFC models into optimized public GLB/GLTF assets. The initial candidates are selected from the discovery ranking and will include a balanced mix of complex structural evidence and size-suitable models, starting with candidates such as 7528 W. North Ave, The Place Tukwila, St Andrews Church ECC, D-Tunstall, Paul/Mezzanine, or a BRAYSE subproject after individual asset selection.

Implement React Three Fiber / Three.js viewers with explicit loading, ready, interaction, focus, reset, fullscreen, error, and fallback states. Provide orbit/zoom controls, touch-safe drag thresholds, accessible external controls, semantic alternative content, capped device-pixel ratio, lazy loading, visibility pausing, reduced-motion behavior, and static poster/SVG/2D alternatives. No raw IFC viewer will be exposed.

### Phase 7 — Conversion, SEO, Security, and Operations

Implement the quote/contact flow with React Hook Form, Zod, server-side validation, anti-spam and rate-limit controls, safe error responses, consent logging, and email delivery once sender credentials are configured. Add secure file upload only after storage policy, MIME/size checks, retention, and access controls are approved.

Add route-specific metadata, canonical URLs, semantic heading structure, sitemap, robots rules, Open Graph image strategy, applicable JSON-LD, internal linking, descriptive alt text, and noindex behavior for preview/admin/utility routes. Add consent-aware analytics only after the provider and privacy policy are confirmed. Document domain, email, analytics, storage, database, DNS/CDN, backup, and rollback handoffs rather than assuming credentials.

### Phase 8 — Verification, Hardening, and Release Readiness

Run the complete quality pass, resolve defects, create the initial project checkpoint, and deliver a release package containing source-asset provenance, migrations, required environment variables, deployment checklist, recovery notes, known limitations, and a clear external-credential handoff list.

## 3D and Performance Guardrails

| Requirement       | Implementation rule                                                                                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Asset size        | Use preprocessed GLB/GLTF derivatives, geometry/texture compression where appropriate, texture budgets, and poster images. Raw IFC/DWG/DXF files remain private.                      |
| Code loading      | Lazy-load scene code and model assets by route and visibility; keep the marketing shell useful before WebGL initializes.                                                              |
| Device adaptation | Use desktop, tablet, and mobile camera frames; cap pixel ratio; select simpler assets or static fallback for constrained devices.                                                     |
| Accessibility     | Keep important labels and actions in DOM/HUD controls, provide keyboard navigation and reset controls, and ensure 3D content is not the only way to understand work.                  |
| Failure handling  | Provide deterministic loading indicators, model parse/load error states, no-WebGL fallback, low-network fallback, and direct project-content access.                                  |
| Motion            | Animate primarily transform and opacity, use scroll effects only for narrative value, disable non-essential movement under `prefers-reduced-motion`, and never block primary actions. |

## Data, Backend, and Security Contract

The public website will use read-only project and evidence queries. The server owns all mutations, validation, storage operations, email operations, and sensitive metadata. The first secure data model will include `projects`, `services`, `projectServices`, `evidenceAssets`, `modelAssets`, `projectEvidence`, `quoteRequests`, `quoteAttachments`, and `consentRecords`, with publication states and source provenance where applicable.

No binary file data will be stored in database tables. Object storage will contain only approved public derivatives and protected, time-limited enquiry attachments. All form inputs receive client-side and server-side Zod validation; uploads receive filename, MIME type, size, and access validation; sensitive actions receive rate limiting; secrets remain outside source control and client bundles.

## Quality and Acceptance Plan

| Area                | Acceptance checks                                                                                                                                                                                          |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Evidence integrity  | Every published asset is traceable to a source root, derivative, publication status, and intended use. Unsupported claims are absent.                                                                      |
| Functional quality  | Public routes, project filters, service links, quote flow, gallery, comparison modules, 3D viewers, and fallbacks work on direct navigation and refresh.                                                   |
| Responsive behavior | Verify primary routes at desktop 1440×900, tablet 768×1024, and mobile 375×812; validate actual composition changes rather than simple scale-down.                                                         |
| Accessibility       | Semantic landmarks, heading order, contrast, visible focus, keyboard navigation, touch targets, screen-reader labels, reduced motion, image alternatives, and no-WebGL fallbacks are verified.             |
| Performance         | Audit initial rendering, asset loading, image/video optimization, JavaScript split points, 3D time-to-interactive, and degraded-device behavior. Heavy media must not block primary content or conversion. |
| Code quality        | TypeScript check, Prettier, project linting where available, unit tests for pure data/validation logic, and Vitest server-route tests.                                                                     |
| Browser QA          | Playwright journeys for navigation, project filtering, a project dossier, quote validation/submission, error/loading states, reduced motion, and viewport screenshots.                                     |
| SEO                 | Unique metadata, canonical strategy, semantic page structure, sitemap, robots, suitable structured data, internal links, alt text, and staging noindex behavior.                                           |
| Security            | Server validation, authorization for protected content operations, parameterized queries, secure headers, rate limits, safe storage boundaries, secret hygiene, and dependency review.                     |

## Assumptions and Open Dependencies

| Item                                        | Assumption or decision needed                                                                                                                           |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source material rights                      | The user has confirmed archive-wide approval for public use. The implementation will still avoid raw-file exposure and preserve a withdrawal mechanism. |
| Client and outcome claims                   | Not present in the archive; do not publish until separately supplied and approved.                                                                      |
| Leadership, contact, legal details          | Use only previously verified material. Missing details remain omitted or clearly marked for approval, never fabricated.                                 |
| Quote routing                               | Requires confirmation of final recipient email, response workflow, spam-prevention preference, and any upload requirement.                              |
| Email delivery                              | Requires an approved sender/domain and provider credentials before live sending.                                                                        |
| Object storage                              | Requires managed storage setup for approved derivatives and protected quote attachments.                                                                |
| 3D conversion                               | IFC-to-GLB/GLTF derivatives require controlled preprocessing, visual verification, and size budgets before public use.                                  |
| Analytics, Search Console, domain, DNS, CDN | Deferred until account access and privacy decisions are provided; implementation will include ready integration boundaries only.                        |
| Style decisions                             | The plan establishes a technical-editorial direction, but the exact design system will be formalized and reviewed before UI composition.                |

## Explicit Non-Goals and Safeguards

The build will not copy source code, brand assets, imagery, or protected implementation from reference sites. It will not expose raw CAD, IFC, DXF, database, backup, log, or confidential archive materials. It will not claim project results, certifications, clients, industry coverage, staff details, or testimonials without verified evidence. It will not use animation or WebGL as a substitute for usable content, conversion clarity, performance, or accessibility.

## Implementation Start Condition

This plan remains the **production blueprint** while the full-source-library review, project/asset mapping, service-to-project mapping, 3D/model assessment, visual/content selection, and final TES website direction are completed. **Do not begin full implementation yet.**

Only after that review has been completed and the final TES website direction has been explicitly approved will implementation begin with the architecture/content-governance phase and the verified vertical slice. The active `todo.md` build lock will remain in place until that approval is recorded.
