# Engineering-Led Refinement Validation

## Desktop visual review — 1440 × 900

The refreshed homepage renders with the new **Engineering Field Ledger** aligned to the right side of the hero. The ledger maintains strong contrast over the approved visual media and combines the selected frame title, technical mode label, and four accessible media selectors without overpowering the headline or primary CTAs.

The closing enquiry module now reads as a technical handoff rather than a generic marketing block. Its service route, project inputs, and delivery timing prompts are concise, visually secondary to the quote CTA, and consistent with the existing TES technical metadata system.

The original project media, service architecture, leadership portraits, review content, quote route, and public-safe project boundaries were preserved.

## Responsive visual review — 375 × 812 and 768 × 1024

The mobile composition preserves the narrative order: headline, primary actions, selected project context, services, workflow, project outputs, and quote handoff. The ledger becomes a contained reading panel below the hero copy and keeps its four selectors large enough to remain distinct touch targets. The final handoff markers wrap without crowding the quote action.

At tablet width, the hero is deliberately recomposed into a vertical editorial layout. The technical ledger remains full-width and readable, rather than attempting to compress a desktop sidecar into a narrow column. The process rail retains its active-state grid, and project cards keep their information hierarchy without clipped captions.

## Quality and route checks

The new media selectors use native buttons with explicit labels, `aria-pressed` state, visible focus styling inherited from the TES global focus contract, and 2.6rem minimum height. Hero rotation continues to stop when the visitor has enabled reduced motion. The custom interaction is therefore supplemental to ordinary keyboard and touch input rather than a pointer-dependent control.

`pnpm check`, the complete Vitest suite, and `pnpm build` passed. The suite contains **23 test files and 37 tests**, including coverage for the hero-media registry and the rendered field ledger. Direct requests to the homepage, a representative project dossier, and the contact route each returned HTTP 200 after the change.

The production build still reports pre-existing large-chunk guidance for the main client bundle and lazy 3D viewer bundle. The 3D viewer remains code-split; further bundle reduction should be treated as a dedicated performance pass rather than bundled into this visual refinement.

## Direct keyboard and reduced-motion browser checks

The final selector dimensions meet a **44px minimum height**. In the real browser accessibility tree, the ledger rendered as a named complementary region with four labelled buttons. A non-active selector received programmatic focus and was activated with the Enter key; the expected selected media state was exposed through the control’s native `aria-pressed` behavior.

With browser-level reduced motion emulation enabled, the TES homepage continued to render the complete hero and field ledger. The initially selected media remained unchanged for eight seconds—longer than the normal 6.5-second rotation interval—confirming that the rotation effect is suppressed when reduced motion is requested.
