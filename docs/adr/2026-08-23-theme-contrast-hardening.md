# Theme Contrast Hardening

## Trigger

The light-mode screenshots showed dark image and active-card surfaces retaining theme-flipped dark foreground tokens. This made the active workflow/process card, the first service card with its image reveal, and dark hero/caption overlays difficult or impossible to read.

## Root cause

The designed light theme correctly changes `--tes-on-surface` and `--tes-muted` to dark ink values. Several reusable components still use fixed dark overlays or fixed dark active-state backgrounds and continue to consume those surface tokens. The mismatch causes dark-on-dark content when Light Mode is active.

## Decision

Keep the existing global Dark/Light semantic system, but add explicit inverse-surface semantic tokens for text, muted text, borders, and controls displayed over deliberately dark media or technical panels. Apply those tokens to every audited fixed-dark media overlay and active selector state. Keep normal light-surface text on the existing surface tokens. Replace the undefined `--tes-mist` figcaption token with an explicit inverse-muted token.

## Acceptance criteria

| Criterion | Evidence required |
| --- | --- |
| Fixed dark media overlays remain readable in Light and Dark Modes | Browser inspection of hero, service hover/focus reveal, workflow rail, workflow visual, and related image panels |
| Active and hover sequence cards remain readable in Light and Dark Modes | Browser inspection of process and sequence selectors |
| Normal light-surface text remains dark and clear in Light Mode | Desktop and mobile screenshots of services and supporting cards |
| Layout remains responsive and interactions remain accessible | Browser checks at desktop, tablet, and mobile sizes; keyboard/focus inspection where applicable |
| No unrelated visual regression | Type, test, lint, and production-build checks pass before permanent publication |

## Screenshot evidence

The supplied wide service-grid screenshot shows the first image-reveal card using very low-contrast dark text over a fixed dark image treatment while the neighboring light cards remain readable. The supplied process screenshot shows the same mismatch in the active dark stage panel and active selector. The supplied hero screenshot shows a dark hero overlay with dark text under Light Mode.

## Scope

The repair targets centralized semantic tokens plus the audited Home, process/sequence, media caption, and evidence-overlay components. It does not alter TES content, navigation behavior, scroll-progress behavior, or unrelated routes.

## Verification ledger

| Increment | Evidence | Status | Next action |
| --- | --- | --- | --- |
| Audit | Source inspection and supplied screenshot crops | Complete | Implement inverse-surface tokens and replace mismatched foregrounds |

| Browser verification: hero | Updated preview in Light Mode shows high-contrast white headline, body copy, metadata, and secondary action over the deliberate dark hero image treatment | Complete | Inspect service-hover and process-panel states in Light Mode |
| Browser verification: Light Mode service page | Light-surface headings, body copy, header navigation, and technical information card remain readable at desktop width | Complete | Return to Home to verify the dark image-reveal card and process rail states |
| Browser verification: Light Mode hero and section transition | Hero metadata, copy, actions, and the transition into the light service surface remain legible; no horizontal clipping was observed at desktop width | Complete | Inspect first service card hover/focus and the process rail in Light Mode |
| Browser verification: Light Mode service hover | The dark image reveal is active, but the observed card copy still appears insufficiently light on the dark overlay during hover; further specificity/selector diagnosis is required before release | In progress | Inspect rendered style behavior and strengthen the service-card inverse-state rule |
| Browser verification: Light Mode service hover after explicit selector fix | Hovered service-card title now resolves to a clear inverse foreground over the dark reveal; body copy needs one final brightness increase to meet the same readability standard | In progress | Promote the hover body copy to the inverse foreground with moderated opacity |
| Mobile verification at 375×812 | Hovered service card has inverse dark surface `oklch(0.115 0.018 247)`, title/body foreground `oklch(0.975 0.008 88)`, 0.84 body opacity, cyan accent, and no root horizontal overflow | Complete | Verify the process-rail active panel and desktop/default-dark state |
| Mobile Light Mode workflow rail | Active panel retains dark inverse surface `oklch(0.115 0.018 247)`, high-contrast title `oklch(0.975 0.008 88)`, readable muted body `oklch(0.82 0.05 210)`, and no horizontal overflow at 375×812 | Complete | Check default Dark Mode and finalize release artifacts |
