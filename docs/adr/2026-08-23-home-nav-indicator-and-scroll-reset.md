# ADR: Home navigation indicator and scroll reset

**Status:** Implementing locally; no publication or GitHub action.

## Reproduction

On the local desktop Home route at a non-zero scroll position, the primary-navigation indicator rendered with zero width and opacity because the route effect explicitly cleared the active navigation ID for `/`. The Home link also had no same-route click behavior, so clicking it while already on `/` did not reset the document position.

## Decision

Treat Home as the normal active navigation destination by setting the active ID to `home` when the location is `/`. Add a narrow Home-link click handler that only intercepts an already-current `/` route and performs smooth scroll-to-top. All other links and routes retain existing navigation behavior.

## Verification

At desktop, confirm the Home underline stays visible while scrolled and clicking Home returns the existing page to scroll position zero. Confirm a non-Home route retains its own active indicator and Home navigation remains a normal route transition from that page.

## Increment evidence

After the repair, the desktop Home indicator remained visible at a 3006px scroll position and matched the 38px Home-link width. The first automated scroll-reset click used an ambiguous accessible-link query because the brand home link and nav Home link coexist; the next check targets the exact `Home` navigation label.
The exact primary-navigation Home click was verified from a 3116px scroll position: it returned the current route to `/`, reached scroll position 0, and kept the Home indicator visible. A direct local `/services` browser request produced the development server's 404 fallback rather than an application regression, so the non-Home route check will use the in-app Services link.

## Final verification

The in-app Services navigation still produced its own visible indicator with a 57px width matching the Services label, confirming other routes retain their active behavior. `pnpm check`, `pnpm lint` (0 errors; existing Fast Refresh warnings only), the full test suite (42 files / 73 tests), and the memory-safe production build all passed.
