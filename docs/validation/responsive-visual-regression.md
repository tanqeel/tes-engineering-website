# Responsive Visual Regression Notes

## Desktop — 1440 × 900

The homepage, evidence index, Tukwila case study, structural-steel-detailing service page, and contact route were captured as full pages. The public shell, typography, high-contrast evidence cards, reviewed drawings, service sections, secure enquiry forms, and footer remained visually coherent. The project index is intentionally long because it renders the approved selected-only archive inventory without exposing derivative URLs; its card grid remains structurally intact.

## Tablet — 768 × 1024

The same five routes were captured at tablet width. The header switches to its compact control pattern, case-study evidence changes to a single-column reading flow where appropriate, and the quote forms retain paired fields with readable labels, controls, consent, and attachment constraints. No overlapping text, clipped controls, or visible horizontal overflow appeared in the inspected captures.

## Mobile — 375 × 812

The compact routes retain a one-column presentation with the mobile navigation trigger visible, labelled evidence navigator items, stackable comparison cards, readable service deliverables, and a vertically ordered secure enquiry form. The case-study model section retains its static poster and explicit load action at this width. The selected-only project inventory remains intentionally lengthy because every audited record is represented, but individual cards retain separation and do not expose source files.

No visible clipping, overlapping text, or horizontal overflow was observed across the five inspected mobile captures.

## Interaction and Fallback Regression

A keyboard-only browser journey reached the home link, primary navigation, evidence navigator controls, Tukwila 3D load control, and the secure enquiry fields in logical order. All inspected focused controls reported focus-visible state or a visible outline. Reduced-motion emulation matched the user preference and reduced motion and transition durations to 0.00001 seconds across the sampled interactive public controls.

Each principal public route was directly loaded and refreshed independently: `/`, `/projects`, `/projects/the-place-tukwila`, `/services/structural-steel-detailing`, and `/contact`. All returned HTTP 200 with the expected title and primary heading. A scoped no-WebGL browser check selected the Tukwila viewer fallback after its load action; it confirmed the reviewed drawing remained visible, no canvas was created, and no raw IFC text was exposed.
