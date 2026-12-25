import type {
  ModelFormat,
  SimulatorCategory,
  SimulatorRecord,
} from '../types/simulator';

export const SIMULATOR_CATEGORIES: readonly SimulatorCategory[] = [
  'Flight',
  'Train',
  'Ship',
  'Car',
  'Space',
  'Truck',
  'Ocean',
] as const;

export interface FormatSupportInfo {
  format: ModelFormat;
  extension: string;
  label: string;
  supported: boolean;
  tier: 'primary' | 'optional-planned' | 'unsupported';
  notes: string;
}

export const MODEL_FORMAT_REGISTRY: Record<ModelFormat, FormatSupportInfo> = {
  glb: {
    format: 'glb',
    extension: '.glb',
    label: 'GLB (Binary glTF 2.0)',
    supported: true,
    tier: 'primary',
    notes:
      'Recommended web delivery format. Self-contained geometry, materials, PBR textures, and animations in a single compact file.',
  },
  gltf: {
    format: 'gltf',
    extension: '.gltf',
    label: 'glTF 2.0',
    supported: true,
    tier: 'primary',
    notes:
      'Supported browser format. Keep associated .bin buffers and texture directories intact relative to the .gltf file.',
  },
  obj: {
    format: 'obj',
    extension: '.obj',
    label: 'Wavefront OBJ (+ MTL)',
    supported: false,
    tier: 'optional-planned',
    notes:
      'Optional loader not enabled in this build yet. Convert to optimised .glb or supply a sample .obj/.mtl package to enable and test.',
  },
  fbx: {
    format: 'fbx',
    extension: '.fbx',
    label: 'Autodesk FBX',
    supported: false,
    tier: 'optional-planned',
    notes:
      'Optional loader not enabled in this build yet. FBX files are often large and inconsistent in browsers; convert to .glb via Blender for production.',
  },
  stl: {
    format: 'stl',
    extension: '.stl',
    label: 'STL (Geometry only)',
    supported: false,
    tier: 'optional-planned',
    notes:
      'Optional loader not enabled in this build yet. Carries no materials or textures; convert to .glb with materials before publishing.',
  },
  usdz: {
    format: 'usdz',
    extension: '.usdz',
    label: 'USDZ (AR Quick Look)',
    supported: false,
    tier: 'optional-planned',
    notes:
      'Optional mobile AR export format. Not rendered inline in standard desktop WebGL scenes.',
  },
  unknown: {
    format: 'unknown',
    extension: '',
    label: 'Unknown format',
    supported: false,
    tier: 'unsupported',
    notes:
      'Unrecognised 3D file extension. Export and optimise the asset as .glb (binary glTF 2.0) for reliable browser viewing.',
  },
};

export function inferModelFormat(
  url?: string,
  explicitFormat?: ModelFormat,
): ModelFormat {
  if (explicitFormat && explicitFormat !== 'unknown') {
    return explicitFormat;
  }
  if (!url) {
    return 'unknown';
  }
  const cleanUrl = url.split('?')[0].split('#')[0].toLowerCase();
  if (cleanUrl.endsWith('.glb')) return 'glb';
  if (cleanUrl.endsWith('.gltf')) return 'gltf';
  if (cleanUrl.endsWith('.obj')) return 'obj';
  if (cleanUrl.endsWith('.fbx')) return 'fbx';
  if (cleanUrl.endsWith('.stl')) return 'stl';
  if (cleanUrl.endsWith('.usdz')) return 'usdz';
  return 'unknown';
}

export function getFormatSupport(format: ModelFormat): FormatSupportInfo {
  return MODEL_FORMAT_REGISTRY[format] ?? MODEL_FORMAT_REGISTRY.unknown;
}

export function isValidSafeUrl(value?: string): boolean {
  if (!value) return true;
  const trimmed = value.trim();
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function validateSimulatorRecord(record: SimulatorRecord): string[] {
  const errors: string[] = [];
  if (!record.id.trim()) errors.push('Missing id');
  if (!/^[a-z0-9-]+$/.test(record.slug)) {
    errors.push(`Invalid slug format: ${record.slug}`);
  }
  if (!record.name.trim()) errors.push('Missing name');
  if (!SIMULATOR_CATEGORIES.includes(record.category)) {
    errors.push(`Unsupported category: ${record.category}`);
  }
  if (!isValidSafeUrl(record.modelUrl)) {
    errors.push(`Unsafe modelUrl: ${record.modelUrl}`);
  }
  if (!isValidSafeUrl(record.videoUrl)) {
    errors.push(`Unsafe videoUrl: ${record.videoUrl}`);
  }
  if (!isValidSafeUrl(record.heroImage)) {
    errors.push(`Unsafe heroImage: ${record.heroImage}`);
  }
  return errors;
}
