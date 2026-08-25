# TES Service Visual Alignment Note

Date: 2026-08-25

The completed 3D modelling visual was inspected and confirms the desired service-card standard: a bright, full-bleed, dark technical rendering with the structural subject clearly visible and a calm title-safe area.

A representative approved fallback for Connection Detailing was also inspected. It is a white CAD sheet with a sparse isometric drawing and a title block. The approved as-built fallback was also inspected and is a white shop-drawing review page. Although both are technically relevant, neither matches the requested full-card visual presentation used by services 1 and 12.

The replacement work therefore keeps the completed clear generated visual for services 2–6 and requires similarly clear full-card subjects for services 7–11. No failed image-generation placeholder is acceptable.

## Final repair and permanent-domain verification

The permanent TES release was verified on 25 August 2026 at checkpoint `4d7f4528`.

Services 2–6 now use completed full-card engineering visuals. Services 7–11 retain distinct approved engineering drawing assets, but their shared card presentation applies the `technical-sheet` treatment: a dark, cyan-tinted technical rendering using an `invert`, `sepia`, `saturate`, `hue-rotate`, `brightness`, and `contrast` filter with `screen` blend mode. This removes the prior white-page appearance while keeping the drawing subject visible beneath the existing title-safe overlay.

Permanent-domain checks on both Home and `/services` confirmed twelve cards, twelve loaded image elements, twelve unique sources, and no `Image generation failed` markup. A representative Connection Detailing card confirmed desktop hover reveal at opacity `1`; its technical-sheet filter and blend mode were applied. On a 390 px mobile viewport, that card became active and fully visible in the centered in-view band, then reset after leaving the band.

## Mobile transition audit

The reported final-card state was rechecked at a 390 px viewport on the permanent Home page. The final service cards retain equal 281 px card heights and a single active card state in the DOM. A screenshot was captured around the BOM & Material Lists transition for visual diagnosis; the follow-up work is limited to removing any perceived blank transition area while preserving the one-card-at-a-time rule.

The clarified requirement is visual isolation, not merely a single active-state attribute: a second service card must not appear in the viewport with the active visual. The revised mobile grid gives every service card the available viewport height below the header (`calc(100svh - 4.5rem)`). At 390 px, the active service card measures 772 px high, the next card starts below the visible viewport, and the final-card check reports exactly one active visual on both Home and `/services`.
