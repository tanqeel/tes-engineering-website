# ADR-001: TES Production Architecture

**Status:** Accepted following approval of the complete client archive exploration.

## Context

TES needs a premium, original, engineering-focused public website built from a client-approved source library containing real drawings, estimates, detailing outputs, fabrication files, and IFC models. The source library is an evidence pool, not a web-ready media folder. The application must make real technical work understandable without exposing raw DWG, DXF, IFC, database, backup, log, or confidential source artifacts.

## Decisions

| Decision            | Chosen approach                                                                                                                | Rationale                                                                                                                                |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Application stack   | React 19, TypeScript, Vite, Tailwind 4, Express, tRPC, Drizzle, and Manus OAuth-ready full-stack template                      | Matches the initialized managed project and provides typed frontend-to-server contracts, database support, and secure server boundaries. |
| Content authority   | Structured project/evidence records seeded from the approved archive audit                                                     | Keeps public copy and asset use traceable to real source roots and prevents fabricated claims.                                           |
| Public assets       | Derived, redacted, cropped, optimized assets uploaded to managed storage                                                       | Protects source material and keeps large assets outside the deployable application bundle.                                               |
| Source files        | Stored outside the public application and never exposed by public routes                                                       | Raw engineering formats and support artifacts are not suitable public web assets.                                                        |
| Data access         | Public tRPC read procedures for published content; protected procedures for editorial data only when required                  | Retains a simple public experience without bypassing server-side authorization and validation.                                           |
| 3D delivery         | Preprocessed GLB/GLTF derivatives from selected IFC sources; React Three Fiber/Three.js only where it clarifies technical work | Preserves performance, enables graceful fallback, and avoids browser-side IFC processing.                                                |
| 2D evidence         | Responsive image/PDF-derived visual assets with descriptive captions, modal inspection, and semantic text alternatives         | Technical drawings remain useful without making raw files downloadable.                                                                  |
| Motion              | CSS transitions by default; GSAP only for purposeful scroll or coordinated narrative sequences                                 | Keeps motion fast, interruptible, and respectful of reduced-motion preferences.                                                          |
| Responsive strategy | Desktop-first art direction with intentionally recomposed tablet and mobile states                                             | Meets the client’s requirement for rich desktop storytelling without scaled-down mobile layouts.                                         |
| Conversion          | Validated quote request backed by server-side checks and eventual email delivery                                               | Provides a serious enquiry path without collecting more personal data than required.                                                     |

## Canonical Content Model

The first database migration will implement the following records:

| Record             | Core fields                                                                                                  | Publication purpose                                                 |
| ------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------- |
| `services`         | slug, name, summary, long description, sort order, published state                                           | Evidence-backed TES service pages                                   |
| `projects`         | slug, display name, market, type, summary, root key, publication state, feature rank                         | Project index and dossier routing                                   |
| `projectServices`  | project ID, service ID                                                                                       | Many-to-many service evidence map                                   |
| `evidenceAssets`   | source root, derivative key/URL, kind, caption, alt text, dimensions, publication state, redaction status    | Traceable public image, drawing, document, or comparison derivative |
| `projectEvidence`  | project ID, asset ID, evidence type, display order, featured flag                                            | Page-level evidence assembly without hardcoding assets              |
| `modelAssets`      | project ID, source model name, derivative key/URL, poster key/URL, status, load budget, fallback description | Controlled 3D viewer manifest                                       |
| `quoteRequests`    | contact data, service interest, message, consent, status, timestamp                                          | Secure conversion record                                            |
| `quoteAttachments` | quote request ID, protected storage key, MIME type, size, scan status                                        | Optional protected enquiry files, never public media                |
| `consentRecords`   | subject ID, purpose, policy version, timestamp                                                               | Privacy and form-consent evidence                                   |

## Rendering and Route Contract

Public pages will be built from semantic route components and published data. The first implemented vertical slice is a featured project dossier, using a selected real project, approved public drawing derivatives, service links, a clear evidence narrative, an accessible technical gallery, and a validated quote CTA. The rest of the site expands from this pattern.

## Non-Negotiable Safeguards

1. Every published asset must retain source-root provenance, a public derivative record, a publication state, and a removal path.
2. No raw IFC, DWG, DXF, ZIP, database, backup, log, or private documentation route will be served publicly.
3. The site must not manufacture client names, project outcomes, quantities, certifications, testimonials, ratings, awards, staff details, service locations, or other claims not supported by approved information.
4. 3D scenes are progressive enhancement only. Each scene needs a static visual and semantic alternative.
5. All mutations run through validated server-side procedures; no secrets, storage credentials, or private file paths enter the client bundle.
6. The public experience must remain comprehensible and convertible with JavaScript constrained, WebGL unavailable, motion reduced, or media slow to load.

## Consequences

The initial build includes an asset-curation and preprocessing stage before public UI composition. It also favors a database-backed evidence library over hardcoded project cards. This is more deliberate than a static marketing template, but it protects source material, enables future updates, and keeps the full approved source library usable without treating every raw file as public content.
