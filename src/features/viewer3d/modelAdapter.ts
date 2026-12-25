import type { ModelFormat } from '../../types/simulator';
import { getFormatSupport, inferModelFormat } from '../../data/simulator.schema';

export type ModelResolution =
  | {
      status: 'no-model';
      reason: string;
    }
  | {
      status: 'supported';
      url: string;
      format: 'glb' | 'gltf';
      formatLabel: string;
    }
  | {
      status: 'unsupported';
      url: string;
      format: ModelFormat;
      formatLabel: string;
      reason: string;
    };

/**
 * Inspects a simulator's configured modelUrl/modelFormat and determines whether
 * the active browser viewer can load it directly. Never assumes universal format support.
 */
export function resolveModelAsset(
  modelUrl?: string,
  explicitFormat?: ModelFormat,
): ModelResolution {
  const trimmedUrl = modelUrl?.trim();
  if (!trimmedUrl) {
    return {
      status: 'no-model',
      reason:
        'A production 3D model file (.glb / .gltf) has not been supplied yet. Showing an interactive conceptual preview mesh.',
    };
  }

  const format = inferModelFormat(trimmedUrl, explicitFormat);
  const support = getFormatSupport(format);

  if (support.supported && (format === 'glb' || format === 'gltf')) {
    return {
      status: 'supported',
      url: trimmedUrl,
      format,
      formatLabel: support.label,
    };
  }

  return {
    status: 'unsupported',
    url: trimmedUrl,
    format,
    formatLabel: support.label,
    reason: support.notes,
  };
}

export function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    const context =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    return Boolean(context);
  } catch {
    return false;
  }
}

export function normalizeScale(
  scale?: number | { x: number; y: number; z: number },
): [number, number, number] {
  if (typeof scale === 'number' && Number.isFinite(scale) && scale > 0) {
    return [scale, scale, scale];
  }
  if (scale && typeof scale === 'object') {
    return [scale.x || 1, scale.y || 1, scale.z || 1];
  }
  return [1, 1, 1];
}

export function normalizeVec3(
  vec?: { x: number; y: number; z: number },
): [number, number, number] {
  if (!vec) return [0, 0, 0];
  return [vec.x || 0, vec.y || 0, vec.z || 0];
}
