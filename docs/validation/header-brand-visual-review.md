# Header Brand Visual Review

The current client-derived transparent TES logo treatment is visually correct on a light header surface, but the available source is a **2304 × 1536 PNG** and carries a large amount of transparent canvas around the mark. Its load weight and oversized intrinsic bounds make it unsuitable as the direct header asset.

The inspected 512 × 512 WebP is lightweight but contains a white matte, so it must not replace the transparent-header icon. The selected remediation is to retain the transparent client artwork, prepare a compact transparent header derivative, preload it in the HTML shell, and reserve its dimensions in the shared brand component so the navigation renders as one stable unit.

The completed derivative is a **192 × 192 WebP** at approximately **13 KB**. It preserves the supplied building-and-connection symbol while removing the source white matte. The header now preloads this derivative and renders it with reserved dimensions, eager loading, high fetch priority, synchronous decoding, and no blend mode, so it appears as a stable element of the navigation shell rather than a separately composited image.
