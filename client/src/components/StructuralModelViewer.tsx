import {
  Bounds,
  Center,
  Html,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { AlertCircle, Box, Maximize2, RotateCcw } from "lucide-react";
import React, { Component, Suspense, useMemo, useRef, useState } from "react";
import type { ErrorInfo, ReactNode } from "react";
import type { Group, Vector3 } from "three";

type PublicModel = {
  storageUrl: string;
  componentCount: number | null;
  performanceBudgetKb: number | null;
  fallbackReady: boolean;
};

type StructuralModelViewerProps = {
  model: PublicModel | null;
  posterSrc?: string | null;
  posterAlt?: string | null;
};

export default function StructuralModelViewer({
  model,
  posterSrc,
  posterAlt,
}: StructuralModelViewerProps) {
  const [state, setState] = useState<"poster" | "loading" | "active" | "error">(
    "poster"
  );
  const [resetKey, setResetKey] = useState(0);
  const viewerRef = useRef<HTMLDivElement>(null);
  const modelUrl = resolveModelUrl(model?.storageUrl);
  const loadModel = () => {
    if (!canUseWebGL()) {
      setState("error");
      return;
    }
    setState("loading");
    window.setTimeout(() => setState("active"), 180);
  };
  const toggleFullscreen = () => {
    if (!viewerRef.current) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else {
      void viewerRef.current.requestFullscreen?.();
    }
  };

  if (!modelUrl)
    return (
      <StaticFallback
        posterSrc={posterSrc}
        posterAlt={posterAlt}
        reason="A public 3D derivative is not yet available for this project."
      />
    );
  if (state === "error")
    return (
      <StaticFallback
        posterSrc={posterSrc}
        posterAlt={posterAlt}
        reason="The interactive model could not load. The reviewed drawing remains available below."
      />
    );

  if (state === "poster") {
    return (
      <div className="tes-tech-card overflow-hidden">
        <div className="relative aspect-[1.45] overflow-hidden bg-[var(--tes-surface-soft)]">
          {posterSrc ? (
            <img
              className="size-full object-cover mix-blend-multiply"
              src={posterSrc}
              alt={posterAlt || "Reviewed structural drawing poster"}
            />
          ) : (
            <div className="tes-grid-surface size-full" />
          )}
          <div className="absolute inset-0 grid place-items-center bg-[oklch(0.125_0.018_247_/_0.38)] p-5">
            <button
              className="tes-button-primary"
              type="button"
              onClick={loadModel}
            >
              <Box className="size-4" aria-hidden="true" /> Load 3D derivative
            </button>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 text-[0.62rem] font-bold tracking-[0.1em] text-[var(--tes-muted)]">
          <span>CLICK TO LOAD · ORBIT / ZOOM / RESET</span>
          <span>
            {model?.componentCount
              ? `${model.componentCount} STEEL ELEMENTS`
              : "PUBLIC GLB"}
          </span>
        </div>
      </div>
    );
  }

  if (state === "loading") {
    return <LoadingState posterSrc={posterSrc} posterAlt={posterAlt} />;
  }

  return (
    <div className="tes-tech-card overflow-hidden" ref={viewerRef}>
      <div
        className="relative aspect-[1.45] bg-[var(--tes-deep)]"
        aria-label="Interactive three-dimensional structural steel model"
        role="application"
      >
        <ModelErrorBoundary onError={() => setState("error")}>
          <Canvas
            key={resetKey}
            camera={{ position: [7, 6, 7], fov: 38 }}
            dpr={[1, 1.5]}
            gl={{ antialias: true, alpha: false }}
          >
            <color attach="background" args={["#07111d"]} />
            <hemisphereLight args={["#9bd4df", "#0a1522", 1.6]} />
            <directionalLight
              position={[7, 9, 6]}
              intensity={2.7}
              color="#ffd0a1"
              castShadow
            />
            <directionalLight
              position={[-6, 3, -5]}
              intensity={1.2}
              color="#81c9dc"
            />
            <Suspense fallback={<CanvasLoader />}>
              <Bounds fit clip margin={1.16}>
                <Center>
                  <StructuralProjectModel url={modelUrl} />
                </Center>
                <ViewerControls />
              </Bounds>
            </Suspense>
          </Canvas>
        </ModelErrorBoundary>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-[oklch(0.125_0.018_247_/_0.92)] to-transparent p-4 pt-14">
          <span className="text-[0.62rem] font-bold tracking-[0.12em] text-[var(--tes-paper)]">
            PUBLISHED GLB DERIVATIVE · RAW IFC REMAINS PRIVATE
          </span>
          <span className="pointer-events-auto flex gap-2">
            <button
              className="grid size-9 place-items-center border border-[var(--tes-line)] bg-[oklch(0.125_0.018_247_/_0.75)] text-[var(--tes-paper)]"
              type="button"
              onClick={() => setResetKey(current => current + 1)}
              title="Reset model view"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              <span className="sr-only">Reset model view</span>
            </button>
            <button
              className="grid size-9 place-items-center border border-[var(--tes-line)] bg-[oklch(0.125_0.018_247_/_0.75)] text-[var(--tes-paper)]"
              type="button"
              onClick={toggleFullscreen}
              title="Open fullscreen model"
            >
              <Maximize2 className="size-4" aria-hidden="true" />
              <span className="sr-only">Open fullscreen model</span>
            </button>
          </span>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 text-[0.62rem] font-bold tracking-[0.1em] text-[var(--tes-muted)]">
        <span>
          DRAG TO ORBIT · WHEEL OR PINCH TO ZOOM · TWO-FINGER OR RIGHT-DRAG TO
          PAN
        </span>
        <button
          className="text-[var(--tes-orange)] hover:text-[var(--tes-orange-soft)]"
          type="button"
          onClick={() => setState("poster")}
        >
          USE STATIC DRAWING
        </button>
      </div>
    </div>
  );
}

function StructuralProjectModel({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const clone = useMemo(() => scene.clone(true), [scene]) as Group;
  return <primitive object={clone} />;
}

function CanvasLoader() {
  return (
    <Html center>
      <div className="border border-[var(--tes-line)] bg-[var(--tes-deep)] px-3 py-2 text-xs font-bold tracking-[0.1em] text-[var(--tes-paper)]">
        LOADING MODEL…
      </div>
    </Html>
  );
}

function LoadingState({
  posterSrc,
  posterAlt,
}: {
  posterSrc?: string | null;
  posterAlt?: string | null;
}) {
  return (
    <div className="tes-tech-card overflow-hidden" aria-live="polite">
      <div className="relative aspect-[1.45] overflow-hidden bg-[var(--tes-surface-soft)]">
        {posterSrc ? (
          <img
            className="size-full object-cover mix-blend-multiply"
            src={posterSrc}
            alt={posterAlt || "Reviewed structural drawing poster"}
          />
        ) : (
          <div className="tes-grid-surface size-full" />
        )}
        <div className="absolute inset-0 grid place-items-center bg-[oklch(0.125_0.018_247_/_0.48)]">
          <span className="border border-[var(--tes-line)] bg-[var(--tes-deep)] px-3 py-2 text-xs font-bold tracking-[0.1em] text-[var(--tes-paper)]">
            LOADING MODEL…
          </span>
        </div>
      </div>
      <div className="p-4 text-[0.62rem] font-bold tracking-[0.1em] text-[var(--tes-muted)]">
        PREPARING PUBLIC GLB DERIVATIVE
      </div>
    </div>
  );
}

function ViewerControls() {
  const { camera, gl } = useThree();
  const recordView = React.useCallback(() => {
    gl.domElement.dataset.cameraPosition = camera.position
      .toArray()
      .map(value => value.toFixed(4))
      .join(",");
  }, [camera, gl]);
  React.useEffect(() => {
    const timer = window.setTimeout(recordView, 800);
    return () => window.clearTimeout(timer);
  }, [recordView]);
  return (
    <OrbitControls
      enablePan
      minDistance={3}
      maxDistance={60}
      makeDefault
      onChange={recordView}
    />
  );
}

function StaticFallback({
  posterSrc,
  posterAlt,
  reason,
}: {
  posterSrc?: string | null;
  posterAlt?: string | null;
  reason: string;
}) {
  return (
    <div className="tes-tech-card overflow-hidden">
      <div className="relative aspect-[1.45] overflow-hidden bg-[var(--tes-surface-soft)]">
        {posterSrc ? (
          <img
            className="size-full object-cover mix-blend-multiply"
            src={posterSrc}
            alt={posterAlt || "Reviewed structural drawing"}
          />
        ) : (
          <div className="tes-grid-surface size-full" />
        )}
      </div>
      <p className="flex items-center gap-2 border-t border-[var(--tes-line)] p-4 text-sm leading-6 text-[var(--tes-muted)]">
        <AlertCircle
          className="size-4 shrink-0 text-[var(--tes-orange)]"
          aria-hidden="true"
        />
        {reason}
      </p>
    </div>
  );
}

function canUseWebGL() {
  if (typeof document === "undefined") return false;
  if (
    import.meta.env.DEV &&
    new URLSearchParams(window.location.search).get("tesViewerTest") ===
      "no-webgl"
  )
    return false;
  const canvas = document.createElement("canvas");
  try {
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function resolveModelUrl(storageUrl?: string | null) {
  if (!storageUrl) return null;
  if (
    import.meta.env.DEV &&
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("tesViewerTest") ===
      "invalid"
  ) {
    return "/manus-storage/tes-viewer-intentionally-invalid.glb";
  }
  return storageUrl;
}

class ModelErrorBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(_: Error, __: ErrorInfo) {
    this.props.onError();
  }
  render() {
    return this.state.hasError ? null : this.props.children;
  }
}
