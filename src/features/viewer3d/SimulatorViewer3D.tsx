import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
  useGLTF,
  useProgress,
} from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import {
  AlertCircle,
  Box,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import type { SimulatorRecord } from '../../types/simulator';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ModelErrorBoundary } from './ModelErrorBoundary';
import {
  detectWebGLSupport,
  normalizeScale,
  normalizeVec3,
  resolveModelAsset,
} from './modelAdapter';
import { ProceduralConceptModel } from './proceduralModels';

interface SimulatorViewer3DProps {
  simulator: SimulatorRecord;
  compact?: boolean;
  showFormatNote?: boolean;
}

const DEFAULT_CAMERA_POS: [number, number, number] = [4.4, 2.35, 4.9];

function GltfModel({
  url,
  scale,
  position,
  rotation,
}: {
  url: string;
  scale: [number, number, number];
  position: [number, number, number];
  rotation: [number, number, number];
}) {
  const { scene } = useGLTF(url);
  const cloned = useMemo(() => scene.clone(true), [scene]);

  useEffect(() => {
    return () => {
      cloned.traverse((node) => {
        if ('geometry' in node && node.geometry) {
          const geom = node.geometry as { dispose?: () => void };
          geom.dispose?.();
        }
        if ('material' in node && node.material) {
          const mat = node.material as
            | { dispose?: () => void }
            | Array<{ dispose?: () => void }>;
          if (Array.isArray(mat)) {
            mat.forEach((m) => m.dispose?.());
          } else {
            mat.dispose?.();
          }
        }
      });
    };
  }, [cloned]);

  return (
    <primitive
      object={cloned}
      scale={scale}
      position={position}
      rotation={rotation}
    />
  );
}

function CameraController({
  controlsRef,
  resetSignal,
}: {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
  resetSignal: number;
}) {
  const { camera } = useThree();

  useEffect(() => {
    if (resetSignal === 0) return;
    camera.position.set(...DEFAULT_CAMERA_POS);
    if (controlsRef.current) {
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  }, [camera, controlsRef, resetSignal]);

  return null;
}

function LoadingOverlay() {
  const { active, progress } = useProgress();
  if (!active) return null;
  const pct = Math.round(progress);
  return (
    <div className="viewer-loading" role="status" aria-live="polite">
      <div className="viewer-loading__bar">
        <div
          className="viewer-loading__fill"
          style={{ width: `${Math.max(8, pct)}%` }}
        />
      </div>
      <span className="viewer-loading__label">Loading 3D asset… {pct}%</span>
    </div>
  );
}

export function SimulatorViewer3D({
  simulator,
  compact = false,
  showFormatNote = true,
}: SimulatorViewer3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const reducedMotion = useReducedMotion();

  const [webglAvailable] = useState<boolean>(() => detectWebGLSupport());
  const [autoRotate, setAutoRotate] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [viewerKey, setViewerKey] = useState(0);
  const [contextLost, setContextLost] = useState(false);

  const resolution = useMemo(
    () => resolveModelAsset(simulator.modelUrl, simulator.modelFormat),
    [simulator.modelUrl, simulator.modelFormat],
  );

  const scale = useMemo(() => normalizeScale(simulator.modelScale), [simulator.modelScale]);
  const position = useMemo(
    () => normalizeVec3(simulator.modelPosition),
    [simulator.modelPosition],
  );
  const rotation = useMemo(
    () => normalizeVec3(simulator.modelRotation),
    [simulator.modelRotation],
  );

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(document.fullscreenElement === containerRef.current);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const handleResetView = useCallback(() => {
    setResetSignal((n) => n + 1);
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    const el = containerRef.current;
    if (!el || !document.fullscreenEnabled) return;
    try {
      if (document.fullscreenElement === el) {
        await document.exitFullscreen();
      } else {
        await el.requestFullscreen();
      }
    } catch {
      // Fullscreen may be blocked in restricted contexts; ignore silently.
    }
  }, []);

  const handleToggleAutoRotate = useCallback(() => {
    if (reducedMotion) return;
    setAutoRotate((prev) => !prev);
  }, [reducedMotion]);

  const viewerClasses = [
    'viewer-shell',
    compact ? 'viewer-shell--compact' : '',
    isFullscreen ? 'viewer-shell--fullscreen' : '',
  ]
    .filter(Boolean)
    .join(' ');

  if (!webglAvailable || contextLost) {
    return (
      <div className={viewerClasses} ref={containerRef}>
        <div className="viewer-fallback" role="region" aria-label={`${simulator.name} static preview`}>
          {simulator.posterImage && (
            <img
              src={simulator.posterImage}
              alt={`${simulator.name} preview`}
              className="viewer-fallback__poster"
            />
          )}
          <div className="viewer-fallback__content">
            <Box size={28} aria-hidden="true" className="viewer-fallback__icon" />
            <h3 className="viewer-fallback__title">Interactive 3D unavailable</h3>
            <p className="viewer-fallback__message">
              {contextLost
                ? 'The browser lost its WebGL graphics context. Refresh or retry to restore the viewer.'
                : 'Your browser or device does not currently expose WebGL hardware acceleration. You can still browse all simulator details below.'}
            </p>
            {contextLost && (
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={() => {
                  setContextLost(false);
                  setViewerKey((k) => k + 1);
                }}
              >
                <RotateCcw size={15} aria-hidden="true" />
                Restore viewer
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={viewerClasses}
      role="region"
      aria-label={`Interactive 3D viewer for ${simulator.name}`}
    >
      <div className="viewer-status-bar">
        {resolution.status === 'supported' ? (
          <span className="viewer-badge viewer-badge--live">
            <span className="viewer-badge__dot" aria-hidden="true" />
            {resolution.formatLabel}
          </span>
        ) : resolution.status === 'unsupported' ? (
          <span className="viewer-badge viewer-badge--warn">
            <AlertCircle size={13} aria-hidden="true" />
            Unsupported format ({resolution.format.toUpperCase()})
          </span>
        ) : (
          <span className="viewer-badge viewer-badge--concept">
            Conceptual 3D Preview · Production .glb pending
          </span>
        )}
      </div>

      {resolution.status === 'unsupported' ? (
        <div className="viewer-fallback" role="alert">
          {simulator.posterImage && (
            <img
              src={simulator.posterImage}
              alt={`${simulator.name} poster`}
              className="viewer-fallback__poster"
            />
          )}
          <div className="viewer-fallback__content">
            <AlertCircle size={28} aria-hidden="true" className="viewer-fallback__icon" />
            <h3 className="viewer-fallback__title">
              Cannot display {resolution.formatLabel}
            </h3>
            <p className="viewer-fallback__message">{resolution.reason}</p>
          </div>
        </div>
      ) : (
        <ModelErrorBoundary
          key={viewerKey}
          posterImage={simulator.posterImage}
          fallbackTitle="Could not load 3D model"
          fallbackMessage="The configured model file could not be fetched or parsed. Verify the path under /public/models/ and ensure it is a valid .glb or .gltf asset."
          onReset={() => setViewerKey((k) => k + 1)}
        >
          <div className="viewer-canvas-wrap">
            <Canvas
              shadows
              dpr={[1, 2]}
              camera={{ position: DEFAULT_CAMERA_POS, fov: 36, near: 0.1, far: 100 }}
              gl={{ antialias: true, powerPreference: 'high-performance' }}
              onCreated={({ gl }) => {
                const canvas = gl.domElement;
                canvas.addEventListener('webglcontextlost', (e) => {
                  e.preventDefault();
                  setContextLost(true);
                });
              }}
            >
              <color attach="background" args={['#14171D']} />
              <fog attach="fog" args={['#14171D', 10, 24]} />

              <ambientLight intensity={0.45} />
              <directionalLight
                position={[6, 8, 5]}
                intensity={1.55}
                castShadow
                shadow-mapSize-width={1024}
                shadow-mapSize-height={1024}
              />
              <directionalLight position={[-5, 3, -4]} intensity={0.5} color="#CBD5E1" />

              <Environment resolution={256} frames={1}>
                <Lightformer
                  form="rect"
                  intensity={2.2}
                  position={[0, 6, 4]}
                  scale={[10, 4, 1]}
                  color="#FFFFFF"
                />
                <Lightformer
                  form="rect"
                  intensity={1.4}
                  position={[-6, 3, -2]}
                  scale={[6, 3, 1]}
                  color="#FF4E00"
                />
                <Lightformer
                  form="rect"
                  intensity={1.1}
                  position={[6, 2, -3]}
                  scale={[6, 3, 1]}
                  color="#94A3B8"
                />
              </Environment>

              <Suspense fallback={null}>
                {resolution.status === 'supported' ? (
                  <GltfModel
                    url={resolution.url}
                    scale={scale}
                    position={position}
                    rotation={rotation}
                  />
                ) : (
                  <ProceduralConceptModel
                    preset={simulator.previewPreset}
                    autoRotate={autoRotate}
                    reducedMotion={reducedMotion}
                  />
                )}
              </Suspense>

              <ContactShadows
                position={[0, -0.78, 0]}
                opacity={0.48}
                scale={10}
                blur={2.4}
                far={4}
              />

              <OrbitControls
                ref={controlsRef}
                enableDamping
                dampingFactor={0.07}
                enablePan
                minDistance={2.2}
                maxDistance={12}
                maxPolarAngle={Math.PI / 2 + 0.12}
                autoRotate={resolution.status === 'supported' && autoRotate && !reducedMotion}
                autoRotateSpeed={0.9}
              />
              <CameraController controlsRef={controlsRef} resetSignal={resetSignal} />
            </Canvas>
            <LoadingOverlay />
          </div>
        </ModelErrorBoundary>
      )}

      <div className="viewer-toolbar" aria-label="3D viewer controls">
        <div className="viewer-hint">Drag to orbit · Scroll/pinch to zoom · Right-drag to pan</div>
        <div className="viewer-actions">
          {!reducedMotion && resolution.status !== 'unsupported' && (
            <button
              type="button"
              className={`viewer-btn ${autoRotate ? 'viewer-btn--active' : ''}`}
              onClick={handleToggleAutoRotate}
              aria-pressed={autoRotate}
              title={autoRotate ? 'Pause auto-rotate' : 'Start auto-rotate'}
            >
              {autoRotate ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
              <span className="viewer-btn__text">{autoRotate ? 'Pause' : 'Rotate'}</span>
            </button>
          )}
          <button
            type="button"
            className="viewer-btn"
            onClick={handleResetView}
            title="Reset camera view"
          >
            <RotateCcw size={15} aria-hidden="true" />
            <span className="viewer-btn__text">Reset</span>
          </button>
          {typeof document !== 'undefined' && document.fullscreenEnabled && (
            <button
              type="button"
              className="viewer-btn"
              onClick={handleToggleFullscreen}
              title={isFullscreen ? 'Exit fullscreen' : 'View fullscreen'}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'View fullscreen'}
            >
              {isFullscreen ? (
                <Minimize2 size={15} aria-hidden="true" />
              ) : (
                <Maximize2 size={15} aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </div>

      {showFormatNote && resolution.status === 'no-model' && (
        <p className="viewer-footnote">
          Interactive concept preview rendered in real time. Once Sun Info Media supplies an
          optimised <code>.glb</code> or <code>.gltf</code> file, configure <code>modelUrl</code> in{' '}
          <code>src/data/simulators.ts</code> to load it directly.
        </p>
      )}
    </div>
  );
}
export default SimulatorViewer3D;
