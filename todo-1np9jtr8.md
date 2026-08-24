# Project TODO

- [x] Synchronize production workspace with GitHub commit c945c7d containing the direct theme toggle.
- [x] Validate the direct toggle, persisted preference, no dropdown UI, and responsive behavior in the production workspace.
- [x] Create an auto-published production checkpoint and confirm the permanent site serves the new release.
- [x] Deliver the verified permanent TES website link.
- [x] Re-trigger publication with the completed direct-toggle persistence regression coverage if the permanent bundle remains stale.
- [x] Identify the approved source for the missing six TES services and map them to the existing service data model.
- [x] Add the missing six TES services without changing the existing service-grid visual system.
- [x] Validate twelve service cards in both themes and responsive layouts: desktop uses the existing two-column grid, mobile uses a readable single-column stack, and neither view shows horizontal overflow.
- [x] Create an auto-published production checkpoint and confirm the permanent site serves the twelve-service release: the public /services route returns 200 and renders all twelve cards at desktop and mobile widths without horizontal overflow.
- [x] Deliver the verified permanent TES website link for the twelve-service update.
- [x] Add full catalogue regression coverage and prepare the final permanent-publication retry after the service route returned a temporary maintenance response.
- [x] Ensure direct public /services and new service-detail routes resolve from the server-side fallback catalogue.
