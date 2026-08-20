# Unified public project registry

The managed public project-library JSON is now the authoritative public project source across the TES client and crawler-facing delivery paths.

| Consumer                                                    | Unified mechanism                                                                                                                                         |
| ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Project field, cards, service-project filters, and dossiers | `loadPublicProjectLibrary()` with shared registry types.                                                                                                  |
| Project SEO metadata                                        | The same cached loader plus `publicProjectSummary()`. No special-cased public project metadata remains.                                                   |
| Crawler project lists and dossier fallback                  | The same managed registry path, with no database-backed project fallback.                                                                                 |
| Public tRPC project procedures                              | The managed registry path via `server/publicProjectRegistry.ts`; featured, list, index, and detail responses now share the same normalized project shape. |
| Public project copy                                         | Shared `publicProjectSummary()` output.                                                                                                                   |

The legacy catalogue remains available for secure enquiry, service delivery, and historical database operations, but it is no longer a competing public-project source for crawler/project pages or public tRPC project procedures. When the public registry is unavailable, public project delivery fails closed rather than exposing a divergent legacy record. The unified selector, crawler, and procedure tests pass as part of the current 28-test suite.
