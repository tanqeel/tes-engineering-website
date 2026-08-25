# TES Website Full Audit and Improvement Plan

**Audit date:** 25 August 2026  
**Scope:** Public website, source structure, content architecture, responsive behavior, credibility signals, technical quality, accessibility, and technical SEO.  
**Change policy:** This is an **audit-only** document. No public copy, visuals, testimonials, project records, routes, or functionality were changed as part of this audit.

## Executive Summary

TES already has a credible visual foundation. The site is clearly engineered rather than assembled: the navigation is consistent, the desktop art direction is distinctive, the service structure is comprehensive, the quote flow is purposeful, the mobile header is compact, and the technical quality gate passed. The public site also has crawl directives, a sitemap, route-level metadata, a controlled public project library, keyboard-oriented navigation patterns, a direct theme toggle, and a detailed form-validation path. [1] [2] [3]

The core weakness is **credibility density**, not visual polish. The website frequently explains its publishing system—“controlled public library,” “public project boundary,” “delivery context,” “approved derivatives”—instead of proving the company’s engineering relevance through specific, approved project scope, role, deliverable, process, and outcome information. The public registry holds 92 projects, but 64 of them (69.6%) are titled `Selected Steel Project N`, and only three include authored story fields. That creates the impression of a database inventory rather than a selectively curated engineering portfolio. The correct next move is therefore **not a redesign**. It is a phased shift from abstract system language to approved, buyer-readable technical evidence.

> **Primary recommendation:** Preserve the visual system and core information architecture. Start by rebuilding the **Our Process** story around how a structural-steel client moves from scope to issue-ready information, then improve service differentiation, portfolio evidence, company proof, and enquiry reassurance in that order.

| Overall area | Assessment | Priority |
| --- | --- | --- |
| Visual identity and desktop art direction | Strong, distinctive, and consistent | Maintain |
| Mobile behavior and responsiveness | Usable after the recent card correction; retain regression testing | Maintain / monitor |
| Service architecture | Comprehensive but overlapping in presentation and copy | High |
| Process storytelling | Visually engaging but too abstract and system-led | **Highest content priority** |
| Portfolio credibility | Strong media potential, but generic names and thin stories weaken trust | **Highest trust priority** |
| Reviews and social proof | Plausible technical themes but attribution is too sparse for maximum trust | High |
| About / company proof | Clean but incomplete | High |
| Enquiry conversion | Sound form structure; reassurance and expectation-setting can improve | Medium-high |
| SEO / technical foundation | Healthy baseline; content depth is the main constraint | Medium |
| Build, types, and tests | Healthy | Maintain |

## 1. Evidence Base and Audit Method

The review combined public-route inspection on desktop and 390 px mobile widths, source review of page templates and content registries, public crawl-file checks, and the project quality gate. The following public routes were inspected: Home, Services, Projects, Our Process, Client Reviews, About TES, Contact, Privacy, Accessibility, one service detail page, and a registry-confirmed flagship dossier. The direct source review covered the shared header, quote form, service template, project template, workflow component, project-card component, metadata component, review data model, capability visuals, and public project registry.

| Verification item | Result | Notes |
| --- | --- | --- |
| Tests | Passed | `pnpm test` passed. |
| Type checking | Passed | `tsc --noEmit` passed. |
| Lint | Passed with warnings | 0 errors; 11 existing Fast Refresh warnings. |
| Production build | Passed with warnings | Two minified JavaScript chunks exceed the 500 kB advisory threshold. |
| Mobile width | Passed | Live 390 px check reported `scrollWidth = clientWidth = 390`. |
| Crawl files | Present | `robots.txt` permits public crawling and names `sitemap.xml`. [1] [2] |
| Sitemap | Present | Primary pages, twelve services, and a limited set of project pages are listed. [2] |

## 2. What Is Working Well

### 2.1 Visual identity and interface system

The TES visual language is one of the site’s strongest assets. The steel-blue/near-black field, orange accent, technical grid, restrained cyan annotation color, and editorial-scale headings create a coherent industrial-technical identity. Desktop pages use space well: the hero, service intro, process rail, project cards, reviews, and quote form all belong to the same system. This is especially effective on Home, Services, and Our Process. The existing design should be **refined, not replaced**.

The navigation is also clear. It exposes the seven primary paths—Home, Services, Projects, Our Process, Client Reviews, About TES, and Contact—alongside a direct quote CTA. The source includes active-route state, focus/hover states, a direct theme toggle, a mobile drawer, and an in-page scroll-to-top behavior when Home is selected from Home. [4]

### 2.2 Service breadth and technical orientation

The site covers twelve structural-steel support areas, from design and 3D modeling through fabrication data, quantities, cost support, connection detailing, drawings, as-builts, BOMs, and full trade takeoffs. Each service has a route, defined deliverables, a process, listed tools, a visual, relevant projects, a testimonial association, and an enquiry CTA. This is a strong content architecture. [5]

The recently improved service-visual system adds a useful buyer cue: generated or approved technical visuals now distinguish the service topics, desktop hover preserves reveal behavior, and mobile activation was specifically corrected and verified during the preceding website work. This is a good example of a visual interaction supporting comprehension rather than being decorative.

### 2.3 Practical enquiry structure

The contact path asks for the information a technical buyer expects to share: name, company, email, phone, project type, requested service, message, and consent. The form validates key inputs and creates a clear draft that can be opened in WhatsApp or email after successful submission. [6]

This is a real conversion advantage. The site does not force an opaque sales funnel; instead, it channels an engineering scope into a structured initial conversation.

### 2.4 Responsible public-evidence boundary

The website has a sensible reason for not publishing raw DWG, DXF, IFC, PDF, ZIP, or client-sensitive records. The project-detail and privacy pages explain that the public site uses selected safe derivatives rather than source archives. [7] [8]

This principle should remain. The issue is not the policy; the issue is **how prominently and repetitively it is presented**. A buyer should learn it once, in the right place, rather than experiencing it as the site’s main narrative.

## 3. Priority Findings

### 3.1 Highest priority: the site explains the system more often than it demonstrates the work

The same abstract vocabulary appears repeatedly across Home, Projects, Services, Process, contact and policy pages: “technical delivery path,” “public library,” “controlled project system,” “project field,” “delivery context,” “project-ready output,” and “approved public outputs.” [9]

This language is cautious and internally coherent, but it is not how a fabricator, contractor, design professional, estimator, or construction manager naturally evaluates an engineering partner. They want to understand four things quickly: **what TES receives, what TES does, what TES returns, and where review/revision responsibility sits**.

| Current pattern | Buyer interpretation risk | Better approved-language direction |
| --- | --- | --- |
| “Connected technical delivery path” | Sounds like a platform or internal workflow | “From project brief to issue-ready steelwork information” |
| “Project field” | Sounds like a database label | “Selected steelwork projects” or “Project experience” |
| “Controlled public library” | Explains the publishing system, not value | “Selected public project outputs” |
| “Delivery context” | Vague and repeated | Name the item: drawings, model, takeoff, list, fabrication data, revision set |
| “Evidence-aware project storytelling” | Reads as meta-commentary | “What TES delivered” or “Project scope and published outputs” |
| “Public project boundary” | Appropriate but over-prominent | Keep as a short note below outputs or in Privacy—not as the primary dossier message |

**Recommendation:** Build a controlled copy system. Use technical terms only when they increase precision. Prefer material nouns and verifiable verbs: *review drawings, coordinate members, issue shop drawings, prepare material lists, revise records, support fabrication planning.*

### 3.2 Highest priority: portfolio scale is not supported by portfolio depth

The Projects page states that there are 92 records and 16 managed interactive models. However, 64 of the 92 public records use the generic `Selected Steel Project N` title pattern. Only three records include authored project-story fields, and all three are flagship projects. The shared registry also generates the same generic summary for each project: “{project type} project context with selected public TES outputs.” [10]

This has a direct credibility effect. The portfolio may accurately represent a large approved library, but the **visible naming pattern makes it look unfinished**. It can cause potential buyers to question whether the projects are real, whether the record titles have been anonymized, or whether content has been auto-generated.

> Do **not** invent client names, locations, quantities, values, timeframes, outcomes, or testimonials to fill this gap. Replace generic titles only with source-approved anonymous project labels or release-approved descriptors.

| Portfolio tier | Current condition | Recommended content standard |
| --- | --- | --- |
| Flagship dossiers | Strongest media and model potential; stories are still thin | Minimum: approved project type, TES role, scope, outputs, key coordination consideration, and a safe result statement |
| Representative cards | Many generic labels | Use approved anonymous names such as “Commercial Canopy Steelwork — Australia” only if source records permit them; otherwise limit the card count until content is fit for publication |
| Project detail pages | System explanation dominates the story | Add a concise “TES role / public outputs / scope notes” structure, then move boundary language to a shorter support note |
| Sitemap | Only a limited project subset is listed | Decide whether every public dossier is sufficiently meaningful and unique to index; if not, keep low-detail records out of discovery until enriched |

### 3.3 The Our Process section is visually strong but needs a client-facing workflow

The current seven-stage rail is interactive and visually coherent: **Brief → Model → Detail → Drawings → Quantities → Estimate → Deliver**. [11] The structure is useful, but it makes all stages appear as a universal sequence. In practice, a client seeking shop drawings, connection detailing, a BOQ, a BOM, or as-built changes may enter at different points and may not commission every stage.

The current wording also repeats the same abstract vocabulary found elsewhere: “fabrication context,” “structured trade takeoff information,” and “accountable project communication path.”

#### Recommended Our Process structure

| Section | Purpose | Recommended content direction |
| --- | --- | --- |
| **Hero** | State the practical promise | “From project brief to issue-ready steelwork information.” |
| **How each scope begins** | Reduce uncertainty | Inputs: drawings/specifications/model; service required; deliverables; programme; review contacts. |
| **Core delivery loop** | Explain the work that usually happens | 1. Scope alignment; 2. Model/detail development; 3. Review and revisions; 4. Issue-ready deliverables. |
| **Scope-specific modules** | Stop the false impression that every job passes through all seven stages | Show modeling, shop drawings, CNC data, quantities, estimating, BOMs, and as-builts as selectable modules depending on the commission. |
| **Review checkpoints** | Add professional realism | Explain how questions, redlines, revision issue, and approval boundaries are handled—only using the actual TES process. |
| **What clients receive** | Translate workflow into outputs | Drawings, model views, material lists, quantity schedules, fabrication data, or records depending on scope. |
| **Final CTA** | Lower enquiry friction | “Tell us the project type, required deliverables, and intended issue date.” |

The current interactive rail can be retained as the **scope-specific module selector**, but it should no longer claim to be the universal process. This change would improve honesty, service differentiation, and conversion without needing a new visual language.

### 3.4 Service pages are complete but their differences are not sharp enough

The service pages all follow the same solid template. The problem is that multiple summaries and deliverable lists use interchangeable concepts such as “context,” “agreed outputs,” “information,” “support,” and “review.” [5]

For example, these distinctions should be clearer to a buyer:

| Service group | Buyer question it must answer | Differentiation to make explicit |
| --- | --- | --- |
| Structural Steel Design | “Are you engineering the system or supporting the design team?” | Responsibility boundary, inputs accepted, code/design authority boundary, outputs. |
| 3D Modeling & Detailing | “What is modeled and why?” | LOD or equivalent approved scope language, coordination purpose, model versus drawing deliverables. |
| Shop / Fabrication / GA / Connection / As-built Drawings | “Which drawings are issued for which audience?” | Shop, erection, assembly, connection, fabrication, as-built differences and revision responsibility. |
| CNC / Fabrication Data | “What is production-ready and what must the fabricator verify?” | File/data type, approval sequence, fabrication system compatibility, clear disclaimer. |
| Takeoff / BOQ / BOM / Full Trade | “What is counted, measured, priced, or listed?” | Distinguish measurement, pricing support, material schedule, and complete trade scope. |
| Cost & Procurement Support | “Do you estimate, price, purchase, or advise?” | Make the limits explicit and avoid overlap with quantity takeoff. |

**Recommendation:** Add a small “Best for” and “You receive” pair to every service page, with different copy for each service. This is more useful than adding more generic process language.

### 3.5 Reviews should be preserved but treated as source-dependent trust assets

The review dataset contains twelve detailed quotes, each with a name and service tags only. It has no company, role, project, region, publication consent metadata, or verification marker. [12]

The language is generally more natural and technically grounded than the website’s system copy. However, anonymous-attribution-style cards reduce the confidence lift that testimonials could provide. This cannot be solved by inventing provenance.

| Safe improvement | Requires approved source information |
| --- | --- |
| Improve card hierarchy and reduce repeated service tags | Add company, job title, project type, country, client logo, LinkedIn/profile, or external review link |
| Add an honest site-level note such as “Client names are shown as approved for publication” only if true | Add rating, date, review-platform badge, or verification claim |
| Feature 3–4 more varied quotations instead of all 12 | Reword, combine, or fabricate reviews |

### 3.6 About page and brand naming need a single approved identity decision

The header presents **TES** with the descriptor **Top Engineering Solutions**. The About page uses “Top Engineering Solutions,” while page titles generally use “TES Engineering.” [4] [13]

This may be an intentional short-form/long-form relationship, but the website does not state it. A future buyer may wonder whether “TES Engineering,” “TES,” and “Top Engineering Solutions” refer to the same company, a trading name, or a service brand.

The About page also openly notes that expanded biographies, credentials, and professional links are pending approval. That honesty is preferable to invented detail; however, the page is too thin to answer basic B2B diligence questions.

**Required approval inputs before improvement:** exact legal/trading name, country/registration disclosure policy, office or remote-delivery policy, years operating if verified, professional credentials only if verified, markets served, business email/phone if publication-approved, and the approved LinkedIn URLs.

### 3.7 Conversion can be clearer without adding more form fields

The existing contact form works as a disciplined first-step intake and has meaningful validation. [6] The conversion opportunity is not a longer form; it is setting expectations around the response and handoff.

| Current strength | Improvement opportunity |
| --- | --- |
| Service selector routes scope | Add short service helper text that changes with selected scope, if supported by approved content. |
| Message box permits rich enquiry context | Explain examples of useful inputs: drawings/specifications/model availability, target issue date, revision status, and contact role. |
| WhatsApp/email draft handoff is practical | Explain the post-submit experience before submission, so users do not assume immediate file upload or portal access. |
| Consent check is present | Link clearly to the Privacy page next to the consent statement. |
| Contact page is visually consistent | Add a factual response window, direct contact information, or office details only if approved and operationally supportable. |

### 3.8 SEO is technically sound but needs more distinctive source content

The baseline is healthy: every public page has a title, description, canonical path, robots treatment, Open Graph metadata, and the project routes derive canonical metadata from the public registry. [14] `robots.txt` and `sitemap.xml` are live. [1] [2]

The limiting factor is content quality. Repeated generic summaries, abstract process language, thin company identity, and low-detail projects leave fewer unique, useful facts for search engines or AI retrieval systems to cite. Technical SEO should therefore follow—not precede—the content-evidence work.

## 4. Accessibility, Responsiveness, and Technical Quality

The website has good foundations: semantic navigation, route indicators, labeled form fields, focus-visible patterns, a Radix-based mobile sheet, motion-reduction handling in the visual components, and a dedicated accessibility statement. [4] [6] [15]

At 390 px, the live page did not overflow horizontally and the settled homepage headline was visible at full opacity. The responsive screenshots show a consistent compact header with a theme toggle and menu control. The recent service-card behavior was also specifically corrected to preserve the compact card size and one active mobile visual at a time.

The audit did not perform assistive-technology user testing, a full keyboard traversal of every interactive state, manual screen-reader validation, or production Core Web Vitals measurement. The site should not claim compliance beyond the tested implementation patterns without that evidence.

| Technical item | Audit conclusion | Action |
| --- | --- | --- |
| Test/type/build | Healthy | Keep as mandatory release gate. |
| Lint | 0 errors; 11 Fast Refresh warnings | Clean when touching the relevant component modules. |
| Bundle size | Two output chunks exceed the 500 kB advisory threshold | Profile before adding more heavy visual packages; defer or code-split nonessential interactive modules. |
| Project registry loading | Client-loaded data powers the project index and dynamic metadata | Add graceful loading/skeleton clarity and monitor slow-network behavior. |
| Mobile menu | Source uses a labeled sheet trigger and mobile navigation landmark | Keep a regression test for keyboard opening, focus trapping, close behavior, and route close. |
| Home hero | Settled computed style was visible; initial screenshot captured a transitional appearance | Keep a mobile visual regression test so entrance sequencing never leaves critical text apparently invisible. |

## 5. Phased Improvement Plan

The following plan is designed to preserve the approved TES aesthetic while increasing authenticity, technical clarity, and conversion confidence. No phase should introduce unapproved project facts, client identities, certifications, operating metrics, review claims, or file-sharing promises.

### Phase 0 — Content approval pack

Before changing public credibility content, gather a compact approval pack. Confirm the brand-name relationship; company disclosure policy; leadership profile facts; approved contact channels; response expectation; approved project titles or anonymous descriptors; project role/scope/output notes; review publication permissions; and any verifiable certifications or markets.

**Acceptance criterion:** every proposed public claim can be traced to an approved source.

### Phase 1 — Reframe Our Process

Replace the seven-stage universal narrative with the **core delivery loop + scope-specific modules** model described above. Preserve the current visual rail and technical imagery. Remove or reduce “extensible 4D,” “visualization system,” and system-publication language unless they describe an approved paid capability.

**Acceptance criterion:** a buyer can identify where their project enters, what TES needs, which stages are optional, what review looks like, and what they receive.

### Phase 2 — Sharpen services and quote path

Add `Best for`, `You receive`, `Inputs we need`, and `Scope boundary` micro-sections to the twelve services. Group the Services index into understandable families while keeping every service route. Improve the contact explanation and link its consent text to Privacy.

**Acceptance criterion:** adjacent services are distinguishable without opening every route, and a buyer can choose the right enquiry path with confidence.

### Phase 3 — Curate the portfolio before expanding it

Promote the best 6–12 approved projects. Replace or suppress generic `Selected Steel Project N` cards until they have approved anonymous descriptors. Build a consistent, safe dossier format: project type, TES role, scope, public outputs, a key coordination consideration, and a verified result statement where available. Move public-boundary language into a concise note.

**Acceptance criterion:** every visible project card feels intentionally named, technically meaningful, and sufficiently supported for public browsing.

### Phase 4 — Increase company and review proof

Choose and enforce one brand architecture, enrich leadership only with approved facts, and add operational contact information only if it is reliable. Improve testimonial design but do not manufacture attribution or validation. Use a smaller number of stronger, approval-backed review cards when needed.

**Acceptance criterion:** a buyer can answer “Who is TES?”, “Why trust TES?”, and “How do I reach TES?” without relying on assumptions.

### Phase 5 — Performance, accessibility, and SEO refinement

Profile the large bundles, strengthen visual/keyboard regression coverage, test actual assistive-technology journeys, and add content-led internal links after the service and portfolio enrichment is complete. Review which project pages are truly index-worthy before adding them to the sitemap.

**Acceptance criterion:** no growth in visual complexity causes regressions in mobile performance, keyboard behavior, text contrast, or crawl quality.

## 6. Recommended Next Step: Start With Our Process

Because you asked to move to the **Our Process** section next, the recommended implementation brief is intentionally narrow:

1. Keep the current visual language, seven-stage interaction style, responsive structure, header, footer, colors, and theme behavior.
2. Change the hero message from a system description to a client outcome statement.
3. Split the workflow into a universal **four-step core delivery loop** and optional scope modules.
4. Add factual review/revision checkpoints only after you approve the actual TES delivery practice.
5. Show outputs by service category, not as a promise that all scopes receive the same package.
6. End with a direct quote CTA that asks for project type, required deliverables, and intended issue date.

This approach will make the section more realistic, more useful to technical buyers, and more consistent with the services—without altering the rest of the site.

## References

[1]: https://tesengineeri-nnc99nmy.manus.space/robots.txt "TES robots.txt"
[2]: https://tesengineeri-nnc99nmy.manus.space/sitemap.xml "TES sitemap.xml"
[3]: https://tesengineeri-nnc99nmy.manus.space/ "TES Home"
[4]: https://tesengineeri-nnc99nmy.manus.space/ "TES shared public navigation"
[5]: https://tesengineeri-nnc99nmy.manus.space/services/structural-steel-detailing "Representative TES service detail"
[6]: https://tesengineeri-nnc99nmy.manus.space/contact "TES request-a-quote page"
[7]: https://tesengineeri-nnc99nmy.manus.space/projects/the-place-tukwila-main "Tukwila Main Frame dossier"
[8]: https://tesengineeri-nnc99nmy.manus.space/privacy "TES privacy and enquiry handling"
[9]: https://tesengineeri-nnc99nmy.manus.space/process "TES Our Process"
[10]: https://tesengineeri-nnc99nmy.manus.space/projects "TES projects index"
[11]: https://tesengineeri-nnc99nmy.manus.space/process "TES seven-stage workflow"
[12]: https://tesengineeri-nnc99nmy.manus.space/reviews "TES client reviews"
[13]: https://tesengineeri-nnc99nmy.manus.space/about "TES About page"
[14]: https://tesengineeri-nnc99nmy.manus.space/services "TES services index"
[15]: https://tesengineeri-nnc99nmy.manus.space/accessibility "TES accessibility statement"
