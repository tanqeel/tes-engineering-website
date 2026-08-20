# TES Brand and Experience Redesign Plan

## Goal

Reframe the existing TES public website as a **credible, premium structural-steel engineering company experience** rather than an evidence register. The rebuilt experience will use the supplied official TES logo, approved leadership portraits, approved project-output library, supplied client reviews, and the three supplied demo videos to make the company, services, projects, process, and enquiry path feel intentional, polished, and commercially ready.

The implementation will retain the current secure full-stack foundation, quote intake, SEO, storage boundaries, public-project data model, and tested 3D viewer. It will replace the public-facing language, visual hierarchy, route composition, and content treatment that currently make safety/provenance details more prominent than the engineering work itself.

> **Design principle:** visitors should encounter TES as a capable engineering partner first. Provenance, confidentiality, and raw-file protections will remain implemented and available through discreet labels, captions, legal copy, and backend controls—not as the main marketing message.

## What Will Change

| Current issue                                                                | Planned correction                                                                                                                                                                                                                           |
| ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Text-only TES monogram and minimal navigation                                | Use the supplied official TES logo as the primary brand mark, with accessible text alternative, responsive dark/light treatment, and a fuller commercial navigation system.                                                                  |
| Homepage repeatedly foregrounds “evidence,” “derivatives,” and public limits | Rebuild the narrative around **structural steel capability, project output, workflow, delivery, leadership, and enquiry**. Keep only concise technical/source disclosures where relevant.                                                    |
| Projects read as selected archive inventory                                  | Convert the portfolio to a real **Projects** experience: nine flagship project dossiers, a filterable 78-project project field, output-category labels, market/service filters, and model availability where supplied.                       |
| Service pages are placeholder-light                                          | Expand every service into a sales-ready capability page with practical work scope, process, deliverables, relevant project-output strips, approved testimonials, confirmed software, and a service-preselected enquiry CTA.                  |
| Leadership is name-only                                                      | Use the supplied Imran and Aqeel portraits in an editorial leadership section with verified name and role. No biography, credential, LinkedIn, or personal claim will be invented.                                                           |
| Demo videos are unused                                                       | Review the three supplied videos, identify their visual subject and technical credibility, assign accurate visitor-facing titles/captions, and place only the strongest approved cuts in purposeful homepage, services, or project sections. |
| Rich interactions feel detached from commercial meaning                      | Tie 2D comparisons, 3D viewers, motion, and project galleries to explicit engineering outputs: model, drawing, fabrication detail, quantities, and delivery—not decorative effects.                                                          |

## Source of Truth and Content Governance

The user’s latest public-library handoff is the active presentation source of truth: **78 prepared public project records, 78 WebP project visuals, and 13 generated GLB assets**, with flagship and representative project tiers. This supersedes the current site’s small set of published records and selected-only inventory presentation.

The implementation will preserve these boundaries:

| Content type                                                                                     | Public treatment                                                                                                                                                                          |
| ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Official TES logo and supplied Imran/Aqeel portraits                                             | Compressed, responsive brand and editorial assets; never used to imply unsupported biographies or credentials.                                                                            |
| Flagship project output                                                                          | Full project dossiers with selected overview, model/drawing output stages, relevant deliverable labels, and optional GLB only where the public library provides it.                       |
| Representative project output                                                                    | Filterable portfolio-card treatment with concise, non-invented market/type/service metadata and a project-output image. It will not be inflated into an unsupported long-form case study. |
| Project reviews                                                                                  | The eleven client-provided reviews will be used as attributable supporting proof, allocated by service and geography without altering their meaning or inventing logos.                   |
| Demo videos                                                                                      | Only after review; rendered with captions/poster fallback, no autoplay with sound, and a clear purpose such as “Workflow overview” or “Model and drawing demonstration.”                  |
| Raw IFC, DWG, DXF, CAD, estimates, databases, ZIP files, backups, and sensitive source documents | Remain private. The current block rules, proxy safeguards, metadata stripping, and protected upload policy remain in force.                                                               |

## Visual System and Brand Direction

The visual system will stay original and tied to the supplied TES mark. It will not copy the artwork, layout, code, typography, imagery, or choreography of any reference website.

| Layer         | Design decision                                                                                                                                                                                                                                                                      |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Brand palette | Deep structural navy and logo-derived blue as primaries; graphite for technical surfaces; warm-white drafting paper for contrast; blueprint cyan for data/technical states; restrained safety orange only for active state and conversion actions.                                   |
| Typography    | Keep the project’s established **Space Grotesk** display voice for technical headlines and use **DM Sans** for long-form reading, forms, and metadata. Apply a disciplined uppercase micro-label system for project/output codes, not decorative jargon.                             |
| Layout        | Desktop-authored editorial grids, large project imagery, confident asymmetric hero compositions, light/dark section rhythm, generous whitespace, and intentionally recomposed tablet/mobile layouts rather than scaled desktop modules.                                              |
| Brand imagery | Official logo in header/footer/loading/favicon contexts; leadership portraits in a human trust section; real project-output visuals as the visual lead; video only when it improves explanation.                                                                                     |
| Motion        | Quiet, functional, and reversible: drawing lines resolving into model views, pinned project/output sequences, card reveals, state transitions, and a layered final CTA. Motion is disabled or simplified under reduced motion and never blocks direct-route use or quote conversion. |

## Original Reference-Informed Feature Map

The reference set will guide **interaction grammar**, not copying. Only features that clarify TES’s own process will be included.

| Reference principle                                                | Original TES application                                                                                                                                              | Delivery status after redesign                                            |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| NRG / SiteAssist: phased, pinned progression                       | A compact workflow rail that advances through **Brief → Model → Detail → Drawings → Quantities → Estimate → Delivery**, with active copy and media.                   | Core homepage experience.                                                 |
| Huston / ICOMAT: controlled text-media relationship and comparison | Drawing-to-model and drawing-to-fabrication comparisons using valid TES project-output pairs.                                                                         | Flagship project and service modules.                                     |
| Fabricators Clinic: click-to-load model with output context        | Existing Tukwila viewer becomes a polished “Explore the structural model” module, connected to selected output cards and its reviewed 2D fallback.                    | Improve existing viewer presentation; preserve tested controls/fallbacks. |
| Fabricators Clinic: sequence concept                               | A **Project Outputs** stepper for model, drawings, fabrication detail, and quantity output. A true 4D sequence appears only where ordered asset states are available. | Static/stepper V1; 4D only if data supports it.                           |
| Composites / ACHT: numbered editorial chapters                     | Original TES chapters and section anchors, not copied language or layouts.                                                                                            | Homepage and services.                                                    |
| Orano / Infinity: restrained entry and reveal                      | A short non-blocking brand calibration/loading treatment for heavy media and 3D only; direct routes always remain immediately readable.                               | Progressive enhancement, not a mandatory splash page.                     |
| Lusion: layered final conversion                                   | Drawings, grid, project output, and model linework converge into a strong “Start a Project Discussion” closing section.                                               | Homepage/contact closing CTA.                                             |

## Planned Information Architecture

### Global navigation

Replace the current `Services / Evidence / Method / Contact` presentation with a company-oriented navigation: **Services, Projects, Our Process, About TES, Contact**, with a persistent **Request a Quote** action. The mobile drawer will carry the same labels, an accessible focus sequence, and the official TES logo.

### Homepage story

1. **Hero — “Engineering built on precision.”** The official mark, a controlled real project visual or reviewed video, a clear one-sentence description, and two CTAs: `Explore Projects` and `Request a Quote`.
2. **Capability introduction.** Four commercially clear service pillars, tied to what visitors receive rather than archive status.
3. **Engineering workflow.** A pinned, progressive, accessible method section with real project/model/drawing visuals and the active workflow rail.
4. **Selected project work.** A high-impact flagship project panel plus a curated card set from Tukwila, Fairleigh, Paul Mezzanine, St Andrews, Cerro Coso, Aschebergsgymnasiet, 7528 W. North Ave, and Tunstall Solid Shed.
5. **Project outputs.** An original 2D-to-3D-to-detail sequence showing selected model, drawing, fabrication, quantity, and delivery contexts.
6. **Services in practice.** A concise operational preview with links to full pages.
7. **Client perspective.** A carefully limited review panel using the approved review library; it will support engineering work rather than replace it.
8. **Leadership.** Supplied portraits of CEO Engr. Muhammad Imran and Director Engr. Aqeel Arif, with verified roles and a discreet path to the About page.
9. **Final enquiry.** Layered technical close, project scope framing, secure enquiry CTA, and contact options once the final email spelling is confirmed.

### Services

Create a Services overview and elevate the service-detail routes for: **Structural Steel Design; 3D Modeling & Detailing; Fabrication & Shop Drawings; Full Trade Takeoffs & Cost Estimation**. Existing supporting deliverable categories (e.g., connection detailing, erection/assembly information) will appear beneath their applicable parent service rather than as invented top-level offers.

Each route will use this repeatable pattern: service thesis, relevant project-output lead visual/video, practical activities, delivery workflow, verified deliverables, confirmed software, related project outputs, one relevant approved review, and a preselected request-for-quote CTA.

### Projects

The Projects route will become a real visual project field with:

- featured flagship cards and a filterable representative portfolio;
- filters for market, project type, service, output category, and interactive-model availability;
- project cards that use concise engineering metadata rather than “review required” inventory copy;
- a searchable/list fallback and complete keyboard operation;
- distinct project states for flagship dossiers versus representative work.

Flagship dossier pages will follow: **project overview → selected project outputs → model/drawing interaction → fabrication/connection/quantity context where present → relevant service link → supporting approved review → quote CTA**. Safety information will move to concise inline captions, media disclosures, and page/footer policies.

### About, process, and contact

Add dedicated **About TES** and **Our Process** routes, both linked from the navigation. Use the leadership portraits, verified markets, approved company facts, and the engineering delivery chain. Contact will retain the secure quote form, but its outer presentation will become warmer and more commercially direct. Privacy/accessibility routes remain as implemented.

## Video Review and Placement Plan

Before integration, inspect each supplied WhatsApp video for content, quality, orientation, duration, audible information, presence of confidential data, and whether it is a real TES project output or a demonstration.

| Video file                                | Planned review decision                                                                                                                           | Candidate placement                                                                                     |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `WhatsAppVideo2026-08-20at11.16.57PM.mp4` | Assign a clear technical title, caption, output classification, poster frame, captions/subtitles need, and safe publication status after viewing. | Hero background only if it has a strong text-safe framing; otherwise workflow or project-output module. |
| `WhatsAppVideo2026-08-20at11.20.56PM.mp4` | Assign a title and classify as model, drawing, fabrication, or workflow demonstration after viewing.                                              | Project-output or service page demonstration.                                                           |
| `WhatsAppVideo2026-08-20at11.21.28PM.mp4` | Assign a title and classify as model, drawing, fabrication, or workflow demonstration after viewing.                                              | Project-output or service page demonstration.                                                           |

The implementation will use an optimized MP4/WebM delivery strategy, meaningful poster frame, captions/transcript where audio conveys information, click-to-play controls, native controls or clearly accessible custom controls, lazy loading, no forced sound, and an image/static fallback.

## Data, Media, and Technical Implementation

1. **Asset ingestion.** Copy the supplied official logo and portraits into the controlled external media workspace, produce optimized responsive derivatives without altering identity, and upload only approved web derivatives to managed storage. Reconcile the supplied 78-project `projects.json`, project-output gallery, and 13-model registry with the existing Drizzle seed and public catalogue API.
2. **Content model expansion.** Extend project/output records with presentation-oriented fields: feature tier, card image, output gallery, output category, public caption, service tags, model manifest, project sequence, and public display state. Preserve private provenance fields server-side only.
3. **Reusable presentation system.** Build first-class `ProjectCard`, `ProjectOutputGallery`, `WorkflowRail`, `ProjectOutputStepper`, `TestimonialPanel`, `LeadershipCard`, `VideoModule`, and `SectionIntro` primitives. Retire or reframe the most visibly compliance-led use of `Evidence*` naming in visitor-facing copy without weakening backend safeguards.
4. **3D and comparison upgrades.** Preserve the Tukwila click-to-load model, exact reset behavior, loading/error/no-WebGL fallback, and metadata stripping. Apply the same viewer contract only to supplied approved models that meet performance and presentation review. Add 2D comparison sliders only for verified visual pairs; otherwise use labeled side-by-side output panels.
5. **Motion and performance.** Use lightweight CSS/SVG and optionally GSAP/ScrollTrigger for the workflow and project reveals; lazy-load video, models, and heavy interaction code. Maintain the existing reduced-motion contract, semantic alternative content, image aspect reservations, and mobile-specific composition.
6. **SEO and conversion.** Rework titles, descriptions, headings, internal links, Open Graph assets, schema, sitemap, and crawler fallback around company/services/projects—not internal evidence terms. Keep quote validation, private attachment policy, rate limiting, security headers, and noindex boundaries.

## Required Decisions and Assumptions

| Item                                     | Plan assumption                                                                        | Decision needed before launch                                                                                                      |
| ---------------------------------------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Official email                           | The supplied records conflict between `gamil.com` and `gmail.com`.                     | Confirm the exact final mailbox before publishing it in header/footer/contact/schema.                                              |
| Leadership content                       | Names, roles, and supplied photos are approved.                                        | Provide 40–70 word approved bios, a personal/brand motto if desired, and LinkedIn URLs only if they should be published.           |
| Reviews                                  | The provided 11 review records are approved for web use.                               | Confirm if any quote, attribution, location, or descriptor should be removed or amended.                                           |
| Demo videos                              | Treat as not yet classified until reviewed.                                            | Confirm each video is approved for public publication after the review recommendations are presented.                              |
| 78 project records / 13 models           | Treat the latest public-library handoff as approved public derivative data.            | Confirm whether all 78 appear at launch or whether a smaller rollout set should be public initially; the system will support both. |
| Testimonials/client logos/certifications | No logos or certifications will be added without separate assets and written approval. | Supply any approved logo/certification package if desired.                                                                         |
| Analytics                                | Remain unconfigured in the current site.                                               | Choose a privacy-consistent provider and consent approach before enabling.                                                         |

## Validation and Delivery Plan

After the redesign implementation, rerun the complete quality pass because the new media and route composition will change existing UI behavior:

| Test area         | Required acceptance checks                                                                                                                                                                                                       |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand/media       | Official logo is readable in header/footer/mobile contexts; portraits preserve identity and responsive crops; every video has poster, title, caption, and fallback.                                                              |
| Content integrity | Each published project card and gallery item resolves to the supplied public library; no raw archive path, confidential source metadata, or unsupported result claim reaches the browser.                                        |
| UX                | Desktop 1440×900, tablet 768×1024, and mobile 375×812 review of home, service, project field, flagship dossier, process, about, and contact.                                                                                     |
| Accessibility     | Keyboard focus, drawer navigation, form controls, project filters, comparison controls, video controls/captions, 3D fallback, headings, alt text, contrast, and reduced-motion behavior.                                         |
| Technical         | Type check, unit suite, format/lint checks available in the project, production build, direct-route refresh, crawler render, protected-file checks, security headers, no-WebGL path, model error state, and slow-media behavior. |
| Release           | Save a documented checkpoint, create/verify private GitHub source control without private archive assets or secrets, and provide an updated deployment/handover guide.                                                           |

## Implementation Order

1. Audit the three videos and supplied brand assets; present the proposed titles, placements, and public-use classification for approval.
2. Create a concise content/brand decision record and reconcile the 78-project public library into the existing public catalogue.
3. Implement the official logo, navigation, visual tokens, homepage redesign, leadership imagery, and core project/service presentation primitives as a new premium vertical slice.
4. Build the full projects field, flagship dossier template, services, process, about, and contact experience from the approved data.
5. Integrate approved demo video modules, project-output interactions, further approved GLB viewers, and valid comparisons.
6. Run the full regression suite, production validation, protected-file audit, checkpoint, private repository handoff, and deployment-readiness review.

## Explicit Exclusions

This redesign will not copy reference websites; present raw engineering source files; invent biographies, performance results, testimonials, standards, certifications, software certifications, client logos, or case-study outcomes; or turn the commercial website into a client portal. Game-development and Manim workflows are not appropriate for this production website; the relevant TES, reference-informed Three.js, video, media, and GitHub practices will be used instead.

## Final Explicit Experience and Governance Requirements

The following requirements are binding additions to the redesign scope. They clarify the intended depth of the engineering experience without changing the privacy or evidence rules above.

| Requirement                   | Implementation rule                                                                                                                                                                                                                         |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Complete 2D → 3D → 4D system  | Support drawing, model, structural assembly/disassembly, and stepwise construction views where the approved asset record supports them. A static labeled sequence is always available when 4D source states are not.                        |
| Advanced pointer interaction  | Add original cursor-responsive layers, technical type/color reactions, and engineering-specific micro-interactions for fine pointers only. Touch, keyboard, and reduced-motion users receive equivalent non-pointer controls.               |
| Dynamic project-media hero    | Rotate multiple approved TES project visuals, silent workflow media, and lightweight model states behind stable high-contrast hero copy. Never sacrifice readability or force video playback.                                               |
| Before/after project system   | Treat comparisons as a project-system feature, not a single optional module. Publish comparison controls only for accurate, reviewed pairs and label the relationship precisely.                                                            |
| Full service/project mapping  | Every visible service must link to relevant real archive evidence, and every project must surface its relevant TES service context from the same underlying record.                                                                         |
| Archive-wide intelligence     | The complete approved source library remains the selection pool. The 78 prepared records are the current public layer; safe new derivatives can be added from the broader approved archive after review, redaction, and performance checks. |
| Project identity privacy      | Approved company or organization names may be displayed. Individual/private client names, personal names, and address-led source titles must not appear on public project pages or metadata.                                                |
| Independent review experience | Use only the 11 supplied, approved reviews in a distinct reviews/testimonials experience. Reviews support services and TES overall and do not imply a connection to a particular project unless explicitly verified.                        |
| Interactive 3D controls       | Retain orbit/rotate, drag, pan, zoom, fullscreen, touch controls, loading/error states, and a static 2D fallback for every approved public model.                                                                                           |
| Extensible 4D capability      | Build the sequence viewer as reusable infrastructure with a static-step fallback, not a one-off visual treatment.                                                                                                                           |
| Evidence-aware storytelling   | Use Challenge → Solution → Process → Deliverables → Result only for sections supported by the public record. Do not force a missing narrative stage or invent a result.                                                                     |
| AI media rule                 | AI-generated supporting visuals may clarify the process but must be labeled representative/conceptual and never represented as an actual TES project, employee, client, testimonial, or outcome.                                            |
| One project architecture      | All portfolio cards, project listings, dossiers, service links, comparison states, and SEO use one underlying project data system. No parallel or duplicated Project/Portfolio/Case Study content tracks are permitted.                     |
