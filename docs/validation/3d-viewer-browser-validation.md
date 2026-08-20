# Tukwila 3D Viewer Validation Notes

## Controlled-browser findings

On 20 August 2026, the published Tukwila case-study route exposed the **Load 3D derivative** control and the expected static drawing poster before user activation. The public route identifies the payload as a GLB derivative with **93 steel elements** and makes no raw IFC link available.

The GLB was parsed successfully with the local Three.js loader: four renderable meshes and 126,228 triangles were found. The controlled Firefox automation runtime could not create a WebGL context because `AllowWebgl2:false` restricts it in that environment. This is an automation-runtime limitation, not a GLB parsing failure.

The validation also established that the current browser error does not reliably surface the intended React fallback message. The viewer must perform an explicit WebGL capability check before mounting the canvas so unavailable WebGL consistently renders the existing static drawing fallback rather than relying on renderer-error propagation.

After adding that capability gate, a fresh controlled-browser load again showed the reviewed poster, the explicit **Load 3D derivative** control, and the 93-element delivery summary before activation. The final unavailable-WebGL transition remains to be exercised from this reset state.

The gate was then activated in the same restricted Firefox runtime. The page reported **zero console errors** and exposed the fallback text: “The interactive model could not load. The reviewed drawing remains available below.” The reviewed drawing poster remained present. This verifies the no-WebGL fallback path without asking the browser to load the raw IFC source.

## Unified Project Dossier Revalidation

After the public project system moved to `/projects/the-place-tukwila-main`, the software-WebGL journey was rerun against that route. It confirmed the reviewed poster and explicit load control, an observable loading state, a managed GLB request, active canvas, reset and fullscreen controls, pointer-driven orbit change, reset to the settled initial camera composition, and the deterministic invalid-GLB fallback with a reviewed static drawing and no raw IFC wording.
