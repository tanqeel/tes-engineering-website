# ADR: Global tonal system and compact theme selector

**Status:** Proposed for local implementation; publication is excluded.

## Context

TES currently defaults to a dark palette but relies heavily on near-black page and component backgrounds. Existing theme state supports `light` and `dark` values, yet switching is disabled and the palette does not expose enough semantic surface roles for a designed light mode. The website must retain its engineering identity, typography, orange/cyan accents, navigation, content, layouts, animations, and approved scroll-progress behavior.

## Decision

Retain **Dark Mode** as the persisted default and create a semantic visual system that maps foundation, surface, elevated, technical, paper, text, muted, line, grid, orange, and cyan tokens for both themes. Use controlled tonal alternation—deep canvas → elevated surface → technical panel → visual/project surface → deep canvas—rather than page-specific color substitutions. Enable the existing theme provider and add a compact, keyboard-accessible moon/sun dropdown beside the desktop Request a Quote CTA; on mobile, retain access beside the navigation trigger without crowding the header.

## Scope

Update shared CSS tokens and reusable surface primitives first, then replace the highest-impact hard-coded surface treatments on representative page and component patterns. Preserve the 3px orange scroll-progress line and all existing content, route structure, and conversion hierarchy. No deployment or GitHub push is included.

## Verification

Verify dark/light persistence, dropdown keyboard and outside-click behavior, 44px touch controls, no horizontal overflow, representative Home/Services/Projects/Project/Process/Reviews/About/Contact routes, reduced motion, type/lint/test/build checks, and 375×812, 768×1024, and 1440×900 layouts.

## Audit checkpoint

The locally served Home route loaded at desktop after the token and selector implementation. The dark-default page and header control were captured for visual verification; functional theme interaction and responsive checks remain pending.

The desktop header verification found a 44×44 theme control beside the 44px-high Request a Quote CTA. Its accessible name reports the active Dark Mode state, and the selector opens as a separate menu for keyboard and pointer interaction.

The menu rendered Dark Mode and Light Mode as 44px radio-menu items with Dark Mode initially checked. Selecting Light Mode completed successfully through the accessible radio control; theme persistence and the visual token state are next verification targets.

A browser state check exposed that the original provider persisted `light` but did not add the root `.light` class, so the light token set was not applied. The provider now toggles both `.dark` and `.light`; type and targeted component/style tests pass after the repair, and the local page was reloaded for verification.

Light-mode route sweep passed without horizontal overflow on Services, Projects, Process, Reviews, About, and Contact; each route applied the `.light` token class. At 375×812, the compact theme selector and navigation trigger each measured 44×44 px and occupied separate, non-overlapping positions in the 77px header.

At the phone viewport, the opened selector menu fit within the viewport and presented both Dark Mode and Light Mode as 194×44px radio options. Light Mode was correctly marked active after selection.

Keyboard verification passed: Escape closed the mobile selector menu and returned focus to the retained Light Mode control, which remained correctly named and 44×44px.

Final state checks confirmed that clearing the saved preference restores Dark Mode, stores `dark`, and applies only the `.dark` class with no horizontal overflow at 375px. At 768×1024, the theme selector, Request a Quote CTA, and mobile navigation trigger remained distinct 44px controls with no header collision.

## Final validation

`pnpm check` passed. `pnpm test --run` passed with 42 files and 73 tests. `pnpm lint` completed with 0 errors and 11 existing Fast Refresh warnings outside this change. The memory-safe production build completed successfully; the existing bundle-size advisories remain.
