import type { SimulatorRecord } from '../types/simulator';

/**
 * Single source of truth for Sun Info Media's simulator catalogue.
 *
 * IMPORTANT CONTENT POLICY:
 * - All seven categories (Flight, Train, Ship, Car, Space, Truck, Ocean) are kept separate.
 * - Placeholder copy is clearly marked with `isPlaceholderContent: true` and `isPlaceholder: true`.
 * - Do NOT invent hardware specs, DOF counts, dimensions, certifications, or performance claims.
 * - Replace `modelUrl` with a verified `.glb` or `.gltf` path (e.g. `/models/flight-simulator.glb`)
 *   once production 3D assets are supplied. Leave undefined to display the interactive conceptual preview.
 */
export const SIMULATORS: SimulatorRecord[] = [
  {
    id: 'sim-flight',
    slug: 'flight-simulator',
    name: 'Flight Simulator',
    category: 'Flight',
    shortDescription:
      'Interactive aviation and flight simulation experience concept. Detailed configuration and verified product specifications will be added upon company sign-off.',
    fullDescription:
      'Placeholder overview: The Flight Simulator category represents Sun Info Media’s aviation simulation showcase. This entry is structured to present cockpit architecture, training workflows, visual environments, and institutional deployment scenarios once approved product documentation, photography, and 3D assets are supplied.',
    galleryImages: [],
    previewPreset: 'flight',
    modelScale: 1,
    modelPosition: { x: 0, y: 0, z: 0 },
    modelRotation: { x: 0, y: 0, z: 0 },
    keyFeatures: [
      'Structured slot for verified flight-deck and control interface highlights (placeholder)',
      'Structured slot for visual environment and weather scenario overview (placeholder)',
      'Structured slot for instructor/operator review workflow details (placeholder)',
    ],
    specifications: [
      {
        label: '3D Delivery Format',
        value: 'Pending supplied asset (.glb / .gltf recommended)',
        isPlaceholder: true,
      },
      {
        label: 'Hardware Configuration',
        value: 'To be confirmed by Sun Info Media',
        isPlaceholder: true,
      },
      {
        label: 'Footprint & Power',
        value: 'To be confirmed by Sun Info Media',
        isPlaceholder: true,
      },
    ],
    applications: [
      'Aviation familiarisation and introductory learning (category placeholder)',
      'Educational institutions and exhibition showcases (category placeholder)',
      'Procedure demonstration environments (category placeholder)',
    ],
    learningOutcomes: [
      'Verified learning objectives to be supplied with official brochure (placeholder).',
    ],
    audience: ['Educational institutions', 'Exhibition visitors', 'Training centres'],
    tags: ['aviation', 'flight', 'cockpit', 'aerospace', 'training'],
    status: 'published',
    isPlaceholderContent: true,
    enquiryLabel: 'Enquire about Flight Simulator',
    enquiryDestination: {
      email: 'admin@sunnetwork.info',
      phone: '+91 77880 03366',
      url: 'https://sunnetwork.co.in/',
    },
    seoTitle: 'Flight Simulator | Sun Info Media Simulator Hub',
    seoDescription:
      'Explore the Flight Simulator showcase entry in Sun Info Media’s interactive 3D simulator catalogue.',
  },
  {
    id: 'sim-train',
    slug: 'train-simulator',
    name: 'Train Simulator',
    category: 'Train',
    shortDescription:
      'Interactive rail operations and locomotive driving experience concept. Final product copy and verified specifications pending official assets.',
    fullDescription:
      'Placeholder overview: The Train Simulator category presents rail operations and driving simulation concepts. Once verified descriptions, media galleries, and optimised 3D assets are provided, this page will detail cab ergonomics, route contexts, and operational use cases without altering layout code.',
    galleryImages: [],
    previewPreset: 'train',
    modelScale: 1,
    modelPosition: { x: 0, y: 0, z: 0 },
    modelRotation: { x: 0, y: 0, z: 0 },
    keyFeatures: [
      'Structured slot for cab control and signalling system highlights (placeholder)',
      'Structured slot for route and station scenario overview (placeholder)',
      'Structured slot for operational safety briefing support (placeholder)',
    ],
    specifications: [
      {
        label: '3D Delivery Format',
        value: 'Pending supplied asset (.glb / .gltf recommended)',
        isPlaceholder: true,
      },
      {
        label: 'Cab & Display Setup',
        value: 'To be confirmed by Sun Info Media',
        isPlaceholder: true,
      },
      {
        label: 'Dimensions & Installation',
        value: 'To be confirmed by Sun Info Media',
        isPlaceholder: true,
      },
    ],
    applications: [
      'Rail operations awareness and demonstration (category placeholder)',
      'Technical education and visitor experience zones (category placeholder)',
      'Route familiarisation showcases (category placeholder)',
    ],
    learningOutcomes: [
      'Verified learning objectives to be supplied with official brochure (placeholder).',
    ],
    audience: ['Rail training groups', 'Museums & science centres', 'Institutions'],
    tags: ['rail', 'train', 'locomotive', 'transit', 'operations'],
    status: 'published',
    isPlaceholderContent: true,
    enquiryLabel: 'Enquire about Train Simulator',
    enquiryDestination: {
      email: 'admin@sunnetwork.info',
      phone: '+91 77880 03366',
      url: 'https://sunnetwork.co.in/',
    },
    seoTitle: 'Train Simulator | Sun Info Media Simulator Hub',
    seoDescription:
      'Explore the Train Simulator showcase entry in Sun Info Media’s interactive 3D simulator catalogue.',
  },
  {
    id: 'sim-ship',
    slug: 'ship-simulator',
    name: 'Ship Simulator',
    category: 'Ship',
    shortDescription:
      'Surface vessel navigation and maritime bridge simulation concept. Kept distinct from the Ocean Simulator category pending product confirmation.',
    fullDescription:
      'Placeholder overview: The Ship Simulator category focuses specifically on vessel navigation, bridge instrumentation, and maritime operations concepts. It is intentionally separated from the Ocean Simulator entry so surface-vessel capabilities and marine/ocean-environment capabilities can be documented accurately once official specifications are supplied.',
    galleryImages: [],
    previewPreset: 'ship',
    modelScale: 1,
    modelPosition: { x: 0, y: 0, z: 0 },
    modelRotation: { x: 0, y: 0, z: 0 },
    keyFeatures: [
      'Structured slot for bridge console and vessel handling highlights (placeholder)',
      'Structured slot for harbour and waterway navigation overview (placeholder)',
      'Structured slot for maritime communication workflow details (placeholder)',
    ],
    specifications: [
      {
        label: '3D Delivery Format',
        value: 'Pending supplied asset (.glb / .gltf recommended)',
        isPlaceholder: true,
      },
      {
        label: 'Bridge Configuration',
        value: 'To be confirmed by Sun Info Media',
        isPlaceholder: true,
      },
      {
        label: 'Space & Power Requirements',
        value: 'To be confirmed by Sun Info Media',
        isPlaceholder: true,
      },
    ],
    applications: [
      'Maritime navigation familiarisation (category placeholder)',
      'Harbour and coastal vessel demonstration (category placeholder)',
      'Educational maritime exhibits (category placeholder)',
    ],
    learningOutcomes: [
      'Verified learning objectives to be supplied with official brochure (placeholder).',
    ],
    audience: ['Maritime academies', 'Institutional buyers', 'Exhibition visitors'],
    tags: ['ship', 'maritime', 'vessel', 'bridge', 'navigation'],
    status: 'published',
    isPlaceholderContent: true,
    enquiryLabel: 'Enquire about Ship Simulator',
    enquiryDestination: {
      email: 'admin@sunnetwork.info',
      phone: '+91 77880 03366',
      url: 'https://sunnetwork.co.in/',
    },
    seoTitle: 'Ship Simulator | Sun Info Media Simulator Hub',
    seoDescription:
      'Explore the Ship Simulator showcase entry in Sun Info Media’s interactive 3D simulator catalogue.',
  },
  {
    id: 'sim-car',
    slug: 'car-simulator',
    name: 'Car Simulator',
    category: 'Car',
    shortDescription:
      'Road driving and passenger vehicle handling simulation concept. Ready for approved specifications, imagery, and optimised 3D assets.',
    fullDescription:
      'Placeholder overview: The Car Simulator category showcases road driving, driver-assistance familiarity, and vehicle-handling simulation concepts. Approved details covering hardware layout, display arrangement, safety scenarios, and media will populate this page once verified.',
    galleryImages: [],
    previewPreset: 'car',
    modelScale: 1,
    modelPosition: { x: 0, y: 0, z: 0 },
    modelRotation: { x: 0, y: 0, z: 0 },
    keyFeatures: [
      'Structured slot for steering, pedal, and cabin control highlights (placeholder)',
      'Structured slot for urban, highway, and road-condition scenarios (placeholder)',
      'Structured slot for road-safety awareness and assessment overview (placeholder)',
    ],
    specifications: [
      {
        label: '3D Delivery Format',
        value: 'Pending supplied asset (.glb / .gltf recommended)',
        isPlaceholder: true,
      },
      {
        label: 'Cabin & Seating Layout',
        value: 'To be confirmed by Sun Info Media',
        isPlaceholder: true,
      },
      {
        label: 'Installation Footprint',
        value: 'To be confirmed by Sun Info Media',
        isPlaceholder: true,
      },
    ],
    applications: [
      'Driver awareness and road-safety demonstrations (category placeholder)',
      'Educational campuses and public exhibitions (category placeholder)',
      'Introductory vehicle-handling experiences (category placeholder)',
    ],
    learningOutcomes: [
      'Verified learning objectives to be supplied with official brochure (placeholder).',
    ],
    audience: ['Driving awareness programmes', 'Universities', 'Public venues'],
    tags: ['car', 'automotive', 'driving', 'road safety', 'vehicle'],
    status: 'published',
    isPlaceholderContent: true,
    enquiryLabel: 'Enquire about Car Simulator',
    enquiryDestination: {
      email: 'admin@sunnetwork.info',
      phone: '+91 77880 03366',
      url: 'https://sunnetwork.co.in/',
    },
    seoTitle: 'Car Simulator | Sun Info Media Simulator Hub',
    seoDescription:
      'Explore the Car Simulator showcase entry in Sun Info Media’s interactive 3D simulator catalogue.',
  },
  {
    id: 'sim-space',
    slug: 'space-simulator',
    name: 'Space Simulator',
    category: 'Space',
    shortDescription:
      'Spaceflight and space exploration simulation experience concept. Structured for future orbital mission details and production 3D assets.',
    fullDescription:
      'Placeholder overview: The Space Simulator category is dedicated to spaceflight and space-exploration simulation experiences. Replace this placeholder copy with approved mission themes, interactive storytelling elements, installation context, and official imagery once confirmed by Sun Info Media.',
    galleryImages: [],
    previewPreset: 'space',
    modelScale: 1,
    modelPosition: { x: 0, y: 0, z: 0 },
    modelRotation: { x: 0, y: 0, z: 0 },
    keyFeatures: [
      'Structured slot for spacecraft module and console overview (placeholder)',
      'Structured slot for orbital and exploration visual scenarios (placeholder)',
      'Structured slot for interactive educational storytelling elements (placeholder)',
    ],
    specifications: [
      {
        label: '3D Delivery Format',
        value: 'Pending supplied asset (.glb / .gltf recommended)',
        isPlaceholder: true,
      },
      {
        label: 'Enclosure & Visual Setup',
        value: 'To be confirmed by Sun Info Media',
        isPlaceholder: true,
      },
      {
        label: 'Site Requirements',
        value: 'To be confirmed by Sun Info Media',
        isPlaceholder: true,
      },
    ],
    applications: [
      'Science centres, planetariums, and museum exhibits (category placeholder)',
      'STEM outreach and space-exploration education (category placeholder)',
      'Interactive visitor experience installations (category placeholder)',
    ],
    learningOutcomes: [
      'Verified learning objectives to be supplied with official brochure (placeholder).',
    ],
    audience: ['Science museums', 'Schools & universities', 'General visitors'],
    tags: ['space', 'spacecraft', 'orbital', 'exploration', 'stem'],
    status: 'published',
    isPlaceholderContent: true,
    enquiryLabel: 'Enquire about Space Simulator',
    enquiryDestination: {
      email: 'admin@sunnetwork.info',
      phone: '+91 77880 03366',
      url: 'https://sunnetwork.co.in/',
    },
    seoTitle: 'Space Simulator | Sun Info Media Simulator Hub',
    seoDescription:
      'Explore the Space Simulator showcase entry in Sun Info Media’s interactive 3D simulator catalogue.',
  },
  {
    id: 'sim-truck',
    slug: 'truck-simulator',
    name: 'Truck Simulator',
    category: 'Truck',
    shortDescription:
      'Heavy vehicle driving and commercial road operations concept. Placeholder entry awaiting verified specs, imagery, and 3D model files.',
    fullDescription:
      'Placeholder overview: The Truck Simulator category represents heavy-vehicle driving and commercial road-operations simulation. Approved details regarding cab architecture, visibility scenarios, cargo/route contexts, and deployment options will be added once verified by Sun Info Media.',
    galleryImages: [],
    previewPreset: 'truck',
    modelScale: 1,
    modelPosition: { x: 0, y: 0, z: 0 },
    modelRotation: { x: 0, y: 0, z: 0 },
    keyFeatures: [
      'Structured slot for heavy-vehicle cab and mirror visibility highlights (placeholder)',
      'Structured slot for highway, ramp, and depot manoeuvring scenarios (placeholder)',
      'Structured slot for defensive driving awareness overview (placeholder)',
    ],
    specifications: [
      {
        label: '3D Delivery Format',
        value: 'Pending supplied asset (.glb / .gltf recommended)',
        isPlaceholder: true,
      },
      {
        label: 'Cab Architecture',
        value: 'To be confirmed by Sun Info Media',
        isPlaceholder: true,
      },
      {
        label: 'Footprint & Power',
        value: 'To be confirmed by Sun Info Media',
        isPlaceholder: true,
      },
    ],
    applications: [
      'Commercial fleet safety familiarisation (category placeholder)',
      'Heavy-vehicle driving awareness demonstrations (category placeholder)',
      'Vocational education and exhibition displays (category placeholder)',
    ],
    learningOutcomes: [
      'Verified learning objectives to be supplied with official brochure (placeholder).',
    ],
    audience: ['Logistics organisations', 'Vocational institutes', 'Training teams'],
    tags: ['truck', 'heavy vehicle', 'logistics', 'commercial', 'driving'],
    status: 'published',
    isPlaceholderContent: true,
    enquiryLabel: 'Enquire about Truck Simulator',
    enquiryDestination: {
      email: 'admin@sunnetwork.info',
      phone: '+91 77880 03366',
      url: 'https://sunnetwork.co.in/',
    },
    seoTitle: 'Truck Simulator | Sun Info Media Simulator Hub',
    seoDescription:
      'Explore the Truck Simulator showcase entry in Sun Info Media’s interactive 3D simulator catalogue.',
  },
  {
    id: 'sim-ocean',
    slug: 'ocean-simulator',
    name: 'Ocean Simulator',
    category: 'Ocean',
    shortDescription:
      'Ocean environment and underwater/marine exploration simulation concept. Distinct from Ship Simulator; exact product scope pending confirmation.',
    fullDescription:
      'Placeholder overview: The Ocean Simulator category is maintained independently from the Ship Simulator to allow dedicated coverage of ocean environments, subsea/underwater exploration, or marine-science simulation once Sun Info Media confirms the exact product purpose, verified specifications, and 3D assets.',
    galleryImages: [],
    previewPreset: 'ocean',
    modelScale: 1,
    modelPosition: { x: 0, y: 0, z: 0 },
    modelRotation: { x: 0, y: 0, z: 0 },
    keyFeatures: [
      'Structured slot to confirm underwater, surface, or marine-science scope (placeholder)',
      'Structured slot for ocean environment and visual immersion highlights (placeholder)',
      'Structured slot for educational or research showcase workflows (placeholder)',
    ],
    specifications: [
      {
        label: 'Product Scope',
        value: 'Confirm exact scope vs. Ship Simulator with Sun Info Media',
        isPlaceholder: true,
      },
      {
        label: '3D Delivery Format',
        value: 'Pending supplied asset (.glb / .gltf recommended)',
        isPlaceholder: true,
      },
      {
        label: 'System Specifications',
        value: 'To be confirmed by Sun Info Media',
        isPlaceholder: true,
      },
    ],
    applications: [
      'Marine and ocean-science exploration showcases (category placeholder)',
      'Educational exhibits and aquarium/museum displays (category placeholder)',
      'Underwater environment visualisation (category placeholder)',
    ],
    learningOutcomes: [
      'Verified learning objectives to be supplied with official brochure (placeholder).',
    ],
    audience: ['Museums & aquariums', 'Marine institutes', 'Exhibition visitors'],
    tags: ['ocean', 'underwater', 'subsea', 'marine', 'exploration'],
    status: 'published',
    isPlaceholderContent: true,
    enquiryLabel: 'Enquire about Ocean Simulator',
    enquiryDestination: {
      email: 'admin@sunnetwork.info',
      phone: '+91 77880 03366',
      url: 'https://sunnetwork.co.in/',
    },
    seoTitle: 'Ocean Simulator | Sun Info Media Simulator Hub',
    seoDescription:
      'Explore the Ocean Simulator showcase entry in Sun Info Media’s interactive 3D simulator catalogue.',
  },
];

export function getPublishedSimulators(): SimulatorRecord[] {
  return SIMULATORS.filter((sim) => sim.status === 'published');
}

export function getSimulatorBySlug(slug: string): SimulatorRecord | undefined {
  return SIMULATORS.find((sim) => sim.slug === slug && sim.status === 'published');
}
