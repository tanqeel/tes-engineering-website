# Post-redesign direct-route validation

Validated on the managed development preview after direct navigation on 20 August 2026.

| Route                                  | Result          | Browser-observed title and primary heading                                                             |
| -------------------------------------- | --------------- | ------------------------------------------------------------------------------------------------------ |
| `/projects`                            | Loaded directly | `Projects \| TES Engineering` — “Engineering work, made clear through selected outputs.”               |
| `/projects/paul-mezzanine`             | Loaded directly | `Australian Mezzanine Structure \| TES Projects` — “Australian Mezzanine Structure”                    |
| `/services/structural-steel-detailing` | Loaded directly | `Structural Steel Design \| TES Engineering` — “Structural Steel Design”                               |
| `/contact`                             | Loaded directly | `Request a Quote \| TES Engineering` — “Bring the scope into focus.”                                   |
| `/`                                    | Loaded directly | `TES Engineering \| Structural Steel Design, Modelling & Drawings` — “Engineering built on precision.” |

The flagship dossier also exposed the expected public-boundary statement, verified 2D/3D comparison labels, four-step static 4D-ready sequence, structured service context, and secure project-enquiry content. No raw DWG, DXF, IFC, PDF, archive, individual-client, or address-led source content was exposed in the browser-visible route.

## Keyboard focus spot check

On the direct-loaded `/projects/paul-mezzanine` route, keyboard-only `Tab` traversal placed a visible focus treatment first on the Top Engineering Solutions home link and then on the Services navigation link. The visible focus indicator remained distinguishable against the dark header background. Full prior keyboard-only, reduced-motion, no-WebGL, and service-mapping journeys remain recorded in the existing validation artifacts.
