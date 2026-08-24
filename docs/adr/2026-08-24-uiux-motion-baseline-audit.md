# TES UI/UX and Motion Baseline Audit

**Date:** 2026-08-24  
**Scope:** Public TES routes at 1440×900 and 375×812 in the existing production-preview experience.

## Verified strengths to preserve

- The existing deep-navy, drafting-paper, cyan metadata, orange conversion, and technical-grid language is coherent and distinct.
- The dark and light theme system, direct theme toggle, 3px orange scroll-progress indicator, responsive header, and existing reduced-motion foundation are already established and must remain.
- Core responsive layouts stay within the viewport at desktop and mobile widths; the twelve-service catalogue remains present and legible.
- The process route, contact form, accessibility route, and project-output presentation provide a strong technical-information basis for further refinement.

## Improvement opportunities

| Surface | Observed opportunity | Refinement direction |
| --- | --- | --- |
| Global technical identity | Manual/ledger cues are uneven across routes | Add a consistent status ledger, route code, stage marker, or scope cue to each major route without changing approved content |
| Orange hierarchy | Orange is strongest when used as a CTA, active route, or detail mark | Reserve orange for conversion, active status, route indicator, and small technical emphasis; avoid decorative headline-scale use |
| Services and reviews | Long listings become visually repetitive at mobile and desktop widths | Add structured grouping, service/rating evidence cues, and clearer section rhythm while keeping all content intact |
| Projects | Repeated dark cards can appear placeholder-like when imagery or metadata is thin | Strengthen dossier-style metadata, public-safe availability states, and loading/empty treatment rather than presenting generic filler states |
| Header and mobile sheet | Navigation already works but can feel more deliberate in its active, press, and open/close states | Standardize control feedback, drawer timing, focus handling, safe spacing, and route-transition feedback |
| Motion system | Existing effects mix hero, card, and component timings | Centralize purposeful timing/easing tokens; keep editorial hero motion, simplify high-frequency interaction motion, and retain reduced-motion fallbacks |
| Forms and controls | The quote form is readable but can benefit from clearer staged completion feedback | Improve field state, error/success feedback, keyboard focus recovery, touch ergonomics, and submission confidence cues |

## Non-negotiable quality rules

- Preserve approved TES branding, theme behavior, page content, twelve-service catalogue, direct theme control, route behavior, and scroll-progress feature.
- Do not depend on hover for essential content; gate hover-only enhancement behind fine-pointer media queries.
- Keep new motion compositor-friendly, use transform and opacity where practical, and provide reduced-motion static states.
- Test Dark and Light Modes at 375×812, 768×1024, and 1440×900 before publication.

## Post-refinement visual verification

Desktop and mobile screenshots of the Home, Projects, Services, Process, and Contact routes confirmed the refined hero hierarchy, field-ledger desktop treatment, one-column mobile service flow, touch-safe workflow controls, dossier-style project metadata, and enquiry-form grouping render without visual clipping. The mobile Home and Process layouts preserve readable stacking order and the contact form remains usable in a narrow single-column flow. The final verification pass will additionally exercise Dark/Light state changes, keyboard focus, tablet sizing, and interactive controls rather than relying on static screenshots alone.

## Cross-theme and interaction verification

The live development audit subsequently covered eight public routes in Dark and Light Modes at 1440×900, 768×1024, and 375×812. Every check retained a visible header and main region, a populated document title, and no root horizontal overflow. The mobile sheet opened from a keyboard-triggered menu action, contained all seven navigation links, exposed the direct theme toggle, and moved focus inside the dialog. Dedicated interaction checks confirmed the theme preference persisted after direct toggling, invalid enquiry fields received `aria-invalid` and alert feedback, the project empty state rendered after a non-matching search, and reduced motion produced an immediate hero state with `scroll-behavior: auto`.

A final state audit confirmed the retained fixed 3px orange progress indicator reaches `scaleX(1)` at the bottom of the page, the mobile sheet closes on Escape after opening, and the controlled project-library failure route presents its recovery message. Under reduced motion, the shared icon controls resolve their transitions to `0.00001s`; the carousel control is verified separately on its Home route before release.

The final Home-route reduced-motion probe verified `0.00001s` transition durations for the hero media, shared icon control, workflow-sequence indicator, and service-card state. This confirms the changed high-visibility motion primitives resolve immediately when motion reduction is requested.

## Permanent deployment verification

The auto-published release propagated to the permanent TES domain with bundle `/assets/index-Cm3PJKRj.js`. Its compiled script contains the new `FIELD SHEET / 001`, `PUBLIC-SAFE STATE`, `SERVICE-LINKED DOSSIER`, and `tes-sequence-dot` markers. An independent permanent-site browser audit then confirmed the desktop field ledger, direct persisted theme toggle, mobile navigation sheet with seven links, retained fixed 3px scroll-progress indicator, and zero horizontal overflow at mobile width.

## Orange precision-panel restoration

The global display-heading rule was returned to the previous full orange panel treatment for precise-pointer hover, with dark precision typography and the original expanding inset panel geometry. The Home hero also restores the always-visible orange title panel shown in the approved reference. Desktop and 375px screenshots of Home, Services, Projects, Process, and Contact confirmed the restored Home panel is fully visible and wraps cleanly on mobile; the remaining route headings retain their established static hierarchy and receive the restored orange treatment through the shared display-heading rule.

The permanent-domain rollout was independently verified after checkpoint `df905841`. The live HTML served the new `index-CqBOH1fL.js` bundle and `index-BtbnRtgF.css` stylesheet; the stylesheet includes the restored `inset: -.04em -.08em`, `scaleX(.04)`, and dark precision foreground markers. A permanent-browser render then confirmed the orange Home title panel and retained direct theme control.
