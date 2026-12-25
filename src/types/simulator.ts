export type SimulatorCategory =
  | 'Flight'
  | 'Train'
  | 'Ship'
  | 'Car'
  | 'Space'
  | 'Truck'
  | 'Ocean';

export type ModelFormat =
  | 'glb'
  | 'gltf'
  | 'obj'
  | 'fbx'
  | 'stl'
  | 'usdz'
  | 'unknown';

export type PublishStatus = 'published' | 'draft';

export interface Vector3Tuple {
  x: number;
  y: number;
  z: number;
}

export interface SimulatorSpecification {
  label: string;
  value: string;
  /** True when the value has not yet been confirmed by Sun Info Media. */
  isPlaceholder?: boolean;
}

export interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
  isPlaceholder?: boolean;
}

export interface SimulatorRecord {
  id: string;
  slug: string;
  name: string;
  category: SimulatorCategory;
  shortDescription: string;
  fullDescription: string;
  heroImage?: string;
  galleryImages: GalleryImage[];
  videoUrl?: string;
  /** Public URL or relative path under /models/. Leave undefined until a real 3D file is supplied. */
  modelUrl?: string;
  /** Explicit format hint; inferred from modelUrl extension when omitted. */
  modelFormat?: ModelFormat;
  posterImage?: string;
  modelScale?: Vector3Tuple | number;
  modelPosition?: Vector3Tuple;
  modelRotation?: Vector3Tuple;
  /** Marks whether a stylized procedural preview concept is shown in place of a supplied CAD/3D model. */
  previewPreset: 'flight' | 'train' | 'ship' | 'car' | 'space' | 'truck' | 'ocean';
  keyFeatures: string[];
  specifications: SimulatorSpecification[];
  applications: string[];
  learningOutcomes: string[];
  audience: string[];
  tags: string[];
  status: PublishStatus;
  /** True while copy contains draft placeholder content awaiting company sign-off. */
  isPlaceholderContent: boolean;
  enquiryLabel: string;
  enquiryDestination: {
    email?: string;
    phone?: string;
    url?: string;
  };
  seoTitle: string;
  seoDescription: string;
}
