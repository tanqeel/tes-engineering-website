# Home Hero Visibility Validation — 2026-08-24

The requested **Live project context / Field Sheet** box has been removed from the Home hero. The desktop dark-theme preview shows the structural background image with notably more visible steel imagery on the right of the hero while retaining readable content on the left.

The Home hero overlay now uses dedicated theme selectors: the dark default uses 88% → 64% → 26% opacity across the horizontal gradient, while Light Mode uses 70% → 43% → 10% to expose more of the background image. The direct theme control was activated in the local preview to continue the Light Mode inspection; final desktop/mobile visual and quality-gate evidence will be appended after verification.

The final local checks confirmed the desktop Dark Mode overlay uses the intentionally stronger 88% → 64% → 26% gradient while keeping the structural image visible, and Light Mode applies the visibly lighter 70% → 43% → 10% gradient. At the mobile width, the Home hero has no horizontal overflow, retains the light headline foreground over the darkened image, and does not render the removed Field Sheet content. The local preview was then resized to the 1440px desktop breakpoint for final validation.

Checkpoint `4642b051` was auto-published and the permanent domain served the new `index-CYp1mqqW.js` and `index-DHLDuBk5.css` assets. The live stylesheet contains two `tes-home-hero-overlay` selectors—base Dark Mode and the Light Mode override—and the published JavaScript contains no `Live project context` text. This confirms the requested field-sheet box is absent from the permanent Home bundle.

## Global text-hover verification

The site-wide desktop fine-pointer rule now applies the TES orange to non-button text links, including the footer links in the provided reference. In a controlled desktop preview, the Privacy footer link completed its transition to `oklch(0.64 0.145 53)` while hovered and returned to its original `oklch(0.36 0.035 225)` after the pointer left. Primary and secondary TES button links are explicitly excluded, and the rule remains within the fine-pointer media query so touch devices preserve their resting text color.

The follow-up scope check confirmed both primary and secondary CTA links are excluded from the global selector, preserving their approved button hover styling. The desktop text-hover validation, source-level media-query coverage, and full quality gate complete the local interaction validation; permanent deployment verification remains pending.

The Home navigation was confirmed as the active route with `aria-current="page"` and a visible navigation indicator after the global text-hover rule was added. The existing focus-visible stylesheet rule remains present. The representative footer-link hover resolves to the appropriate TES orange in both themes: `oklch(0.64 0.145 53)` in Light Mode and `oklch(0.76 0.155 53)` in Dark Mode. The rule remains constrained to `(hover: hover) and (pointer: fine)`, leaving touch/mobile text in its resting state.

Checkpoint `ac885284` was auto-published and the permanent TES domain now serves the new `index-CxrBDqD-.js` bundle and `index-TxuJOrQ9.css` stylesheet. The published CSS contains the global non-button text-link hover selector with the primary and secondary button exclusions.

The post-change 375×812 mobile screenshot confirms that the Home text remains in its resting colors with no horizontal overflow; the hover behavior remains guarded by the desktop fine-pointer query. A cache-bypassed retrieval of the permanent Home route also completed successfully after the new assets propagated.

## All-visible-text hover validation

The expanded fine-pointer rule was checked against non-link text in the Home hero. In Dark Mode, both the main heading and a paragraph transitioned to the TES orange and returned to their precise original colors after the pointer left; the orange primary CTA label remained dark for contrast. Light Mode applies its corresponding TES orange value to the same non-link heading. The post-change 375×812 screenshot confirms that the mobile view remains in its normal resting colors, with no unintended touch-hover state or horizontal overflow.

The direct CTA exclusion was then revalidated after a fresh preview load. The main non-link heading changes from its resting color to the TES orange, while both primary and secondary CTA labels retain their existing readable text colors on hover. Form-entry elements and icon-only controls are not included in the scoped text selector.

On the Contact page, representative input and textarea controls remained at their original text color during hover and did not match the all-text selector. A keyboard-focused text link retained the existing 2px TES-orange focus outline with a 4px offset. These checks complete the protected-control validation for the expanded hover behavior.

Checkpoint `1ed36af9` was auto-published and the permanent domain now serves `index-C5QJCl-v.js` and `index-NKy5F_hP.css`. The live stylesheet contains the all-visible-text selector twice—base transition and hover state—and includes the direct primary/secondary CTA exclusions. A cache-bypassed permanent Home retrieval completed successfully after propagation.

## Motion enhancement validation

The new shared section-reveal enhancer assigned eight non-hero Home sections to the lightweight observer flow while leaving the existing hero reveal untouched. When the Services section entered the viewport, it received `data-tes-revealed="true"`, reached full opacity, and completed its transform at the expected resting state. A reduced-motion emulation then confirmed that no shared reveal classes were added and the Services section remained fully visible immediately.

Checkpoint `08aa55e2` was auto-published and the permanent site now serves `index-DwAKCnLC.js` and `index-Ca2LV_Ti.css`. The live script includes the `data-tes-revealed` marker and intersection-observer implementation. A final 375×812 capture confirms the Home hero remains readable and intact on mobile after the new motion layer.

The final cross-theme runtime check confirmed that the Services reveal settles at full opacity with no residual transform in both Dark Mode and Light Mode. Together with the earlier reduced-motion emulation, this verifies the new motion layer behaves consistently across both themes while remaining disabled for reduced-motion visitors.

## Mobile-first experience validation

A 375px audit covered Home, Services, Projects, Process, About, Contact, and Reviews, followed by a 768px audit of the principal Home, Services, Projects, Process, and Contact flows. The layouts retained clear hierarchy with no observed horizontal overflow. On a 375px runtime check, the mobile navigation sheet exposed all seven links and a selected destination closed the sheet after navigating successfully; the Home media controls also retained their touch-sized controls and state changes. The new mobile card reveal/press feedback is limited to touch-oriented card surfaces and remains disabled when reduced motion is requested.

Checkpoint `0577b3bb` was auto-published and the permanent domain now serves `index-CDo3Q8QW.js` and `index-Dm1iUjFu.css`. The published CSS contains two mobile-card selectors and three item-reveal selectors, confirming the touch-card motion layer reached the permanent site.

The permanent browser verification confirmed that a revealed mobile card has the expected reveal class, full opacity, and no horizontal overflow at 375px, while the same surface has no mobile media-query motion applied at 1440px. In a fresh permanent mobile session, the navigation trigger opened the seven-link sheet successfully when the validation overlay was removed from the test environment.

## Hero CTA contrast correction

The Light Mode Home secondary CTA now resolves to the intended inverse foreground (`oklch(0.975 0.008 88)`) over its dark translucent hero surface at desktop width. The same visible foreground was confirmed in Dark Mode at desktop and 375px mobile widths, with no horizontal overflow.

Checkpoint `b722ef96` was auto-published and the permanent domain now serves `index-Co34JY_C.js` and `index-DrOxrA-t.css`. The permanent runtime check confirmed the same visible inverse foreground in both Light Mode and Dark Mode on the published Home hero.
