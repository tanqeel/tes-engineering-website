# Home Hero Visibility Validation — 2026-08-24

The requested **Live project context / Field Sheet** box has been removed from the Home hero. The desktop dark-theme preview shows the structural background image with notably more visible steel imagery on the right of the hero while retaining readable content on the left.

The Home hero overlay now uses dedicated theme selectors: the dark default uses 88% → 64% → 26% opacity across the horizontal gradient, while Light Mode uses 70% → 43% → 10% to expose more of the background image. The direct theme control was activated in the local preview to continue the Light Mode inspection; final desktop/mobile visual and quality-gate evidence will be appended after verification.

The final local checks confirmed the desktop Dark Mode overlay uses the intentionally stronger 88% → 64% → 26% gradient while keeping the structural image visible, and Light Mode applies the visibly lighter 70% → 43% → 10% gradient. At the mobile width, the Home hero has no horizontal overflow, retains the light headline foreground over the darkened image, and does not render the removed Field Sheet content. The local preview was then resized to the 1440px desktop breakpoint for final validation.
