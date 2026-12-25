import { describe, expect, it } from 'vitest';
import {
  SIMULATOR_CATEGORIES,
  inferModelFormat,
  isValidSafeUrl,
  validateSimulatorRecord,
} from '../data/simulator.schema';
import { getPublishedSimulators, getSimulatorBySlug } from '../data/simulators';
import {
  normalizeScale,
  normalizeVec3,
  resolveModelAsset,
} from '../features/viewer3d/modelAdapter';

describe('Simulator data integrity', () => {
  it('contains all seven distinct required categories', () => {
    const published = getPublishedSimulators();
    const categories = published.map((s) => s.category);
    expect(published).toHaveLength(7);
    for (const cat of SIMULATOR_CATEGORIES) {
      expect(categories).toContain(cat);
    }
    expect(categories).toContain('Ship');
    expect(categories).toContain('Ocean');
  });

  it('has unique ids and slugs across all records', () => {
    const published = getPublishedSimulators();
    const ids = new Set(published.map((s) => s.id));
    const slugs = new Set(published.map((s) => s.slug));
    expect(ids.size).toBe(published.length);
    expect(slugs.size).toBe(published.length);
  });

  it('passes schema validation for every published record', () => {
    for (const record of getPublishedSimulators()) {
      expect(validateSimulatorRecord(record)).toEqual([]);
    }
  });

  it('resolves simulator records by slug', () => {
    expect(getSimulatorBySlug('ship-simulator')?.category).toBe('Ship');
    expect(getSimulatorBySlug('ocean-simulator')?.category).toBe('Ocean');
    expect(getSimulatorBySlug('nonexistent-sim')).toBeUndefined();
  });

  it('blocks unsafe URL schemes', () => {
    expect(isValidSafeUrl('/models/flight.glb')).toBe(true);
    expect(isValidSafeUrl('https://sunnetwork.co.in/')).toBe(true);
    expect(isValidSafeUrl('javascript:alert(1)')).toBe(false);
    expect(isValidSafeUrl('data:text/html,foo')).toBe(false);
  });
});

describe('3D model adapter', () => {
  it('infers model formats accurately including query strings', () => {
    expect(inferModelFormat('/models/plane.glb?v=2')).toBe('glb');
    expect(inferModelFormat('/models/train/scene.gltf#hash')).toBe('gltf');
    expect(inferModelFormat('/models/ship.fbx')).toBe('fbx');
    expect(inferModelFormat('/models/car.obj')).toBe('obj');
    expect(inferModelFormat('/models/truck.stl')).toBe('stl');
    expect(inferModelFormat('/models/space.usdz')).toBe('usdz');
    expect(inferModelFormat('/models/unknown.xyz')).toBe('unknown');
  });

  it('supports glb and gltf, rejects unsupported formats gracefully', () => {
    expect(resolveModelAsset(undefined).status).toBe('no-model');
    expect(resolveModelAsset('/models/flight.glb').status).toBe('supported');
    expect(resolveModelAsset('/models/flight/scene.gltf').status).toBe('supported');

    const fbx = resolveModelAsset('/models/flight.fbx');
    expect(fbx.status).toBe('unsupported');
    if (fbx.status === 'unsupported') {
      expect(fbx.format).toBe('fbx');
      expect(fbx.reason.toLowerCase()).toContain('.glb');
    }

    const unknown = resolveModelAsset('/models/mystery.cad');
    expect(unknown.status).toBe('unsupported');
  });

  it('normalizes scale and vector tuples safely', () => {
    expect(normalizeScale(2)).toEqual([2, 2, 2]);
    expect(normalizeScale({ x: 1, y: 2, z: 3 })).toEqual([1, 2, 3]);
    expect(normalizeScale(undefined)).toEqual([1, 1, 1]);
    expect(normalizeVec3({ x: 0, y: 1.5, z: -2 })).toEqual([0, 1.5, -2]);
    expect(normalizeVec3(undefined)).toEqual([0, 0, 0]);
  });
});
