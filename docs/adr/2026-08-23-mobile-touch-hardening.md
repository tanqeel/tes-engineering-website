# ADR: Mobile touch hardening

**Status:** Implemented locally, pending user-directed publication.

## Context

A mobile audit at 375×812 found no active document-width overflow, but the root allowed horizontal overflow and the navigation trigger measured 40×40 pixels. The site already supports native document scrolling and retains the approved scroll-progress indicator.

## Decision

Apply a narrow, CSS-first hardening change: clip horizontal root overflow, constrain responsive media, preserve vertical touch panning with pinch zoom, and enlarge only the mobile navigation trigger and Home hero media selectors to 44px touch targets. Keep the approved scroll-progress component, content, routes, and desktop design unchanged.

## Verification

Run type, lint, test, and production-build checks. Verify document width, menu target dimensions, scroll-progress direction, and representative layouts at 375×812, 768×1024, and desktop. No publication or GitHub push is part of this change.
