# Home Hero Visibility Validation — 2026-08-24

The requested **Live project context / Field Sheet** box has been removed from the Home hero. The desktop dark-theme preview shows the structural background image with notably more visible steel imagery on the right of the hero while retaining readable content on the left.

The Home hero overlay now uses dedicated theme selectors: the dark default uses 88% → 64% → 26% opacity across the horizontal gradient, while Light Mode uses 70% → 43% → 10% to expose more of the background image. The direct theme control was activated in the local preview to continue the Light Mode inspection; final desktop/mobile visual and quality-gate evidence will be appended after verification.

The final local checks confirmed the desktop Dark Mode overlay uses the intentionally stronger 88% → 64% → 26% gradient while keeping the structural image visible, and Light Mode applies the visibly lighter 70% → 43% → 10% gradient. At the mobile width, the Home hero has no horizontal overflow, retains the light headline foreground over the darkened image, and does not render the removed Field Sheet content. The local preview was then resized to the 1440px desktop breakpoint for final validation.

Checkpoint `4642b051` was auto-published and the permanent domain served the new `index-CYp1mqqW.js` and `index-DHLDuBk5.css` assets. The live stylesheet contains two `tes-home-hero-overlay` selectors—base Dark Mode and the Light Mode override—and the published JavaScript contains no `Live project context` text. This confirms the requested field-sheet box is absent from the permanent Home bundle.

## Global text-hover verification

The site-wide desktop fine-pointer rule now applies the TES orange to non-button text links, including the footer links in the provided reference. In a controlled desktop preview, the Privacy footer link completed its transition to `oklch(0.64 0.145 53)` while hovered and returned to its original `oklch(0.36 0.035 225)` after the pointer left. Primary and secondary TES button links are explicitly excluded, and the rule remains within the fine-pointer media query so touch devices preserve their resting text color.

The follow-up scope check confirmed both primary and secondary CTA links are excluded from the global selector, preserving their approved button hover styling. The desktop text-hover validation, source-level media-query coverage, and full quality gate complete the local interaction validation; permanent deployment verification remains pending.

The Home navigation was confirmed as the active route with `aria-current="page"` and a visible navigation indicator after the global text-hover rule was added. The existing focus-visible stylesheet rule remains present. The representative footer-link hover resolves to the appropriate TES orange in both themes: `oklch(0.64 0.145 53)` in Light Mode and `oklch(0.76 0.155 53)` in Dark Mode. The rule remains constrained to `(hover: hover) and (pointer: fine)`, leaving touch/mobile text in its resting state.
