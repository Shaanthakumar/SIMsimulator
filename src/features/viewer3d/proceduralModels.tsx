import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';
import type { SimulatorRecord } from '../../types/simulator';

interface ProceduralModelProps {
  preset: SimulatorRecord['previewPreset'];
  autoRotate: boolean;
  reducedMotion: boolean;
}

const ACCENT = '#FF4E00';
const HULL_LIGHT = '#E8ECF1';
const HULL_MID = '#8A94A3';
const HULL_DARK = '#252A33';
const GLASS = '#1E293B';
const TRIM = '#CBD5E1';

/**
 * Clean, lightweight conceptual 3D meshes used strictly as interactive stand-ins
 * when a production .glb / .gltf model file has not yet been provided.
 */
export function ProceduralConceptModel({
  preset,
  autoRotate,
  reducedMotion,
}: ProceduralModelProps) {
  const groupRef = useRef<Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current || reducedMotion) return;
    if (autoRotate) {
      groupRef.current.rotation.y += delta * 0.25;
    }
  });

  return (
    <group ref={groupRef} dispose={null}>
      {preset === 'flight' && <FlightConcept />}
      {preset === 'train' && <TrainConcept />}
      {preset === 'ship' && <ShipConcept />}
      {preset === 'car' && <CarConcept />}
      {preset === 'space' && <SpaceConcept />}
      {preset === 'truck' && <TruckConcept />}
      {preset === 'ocean' && <OceanConcept />}
    </group>
  );
}

function FlightConcept() {
  return (
    <group position={[0, 0.2, 0]} rotation={[0.04, -0.35, 0]}>
      {/* Fuselage */}
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <capsuleGeometry args={[0.32, 2.2, 12, 24]} />
        <meshStandardMaterial color={HULL_LIGHT} metalness={0.35} roughness={0.28} />
      </mesh>
      {/* Brand accent cheatline */}
      <mesh position={[0.1, 0.04, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.327, 0.327, 1.9, 24, 1, true]} />
        <meshStandardMaterial color={ACCENT} metalness={0.2} roughness={0.4} transparent opacity={0.92} />
      </mesh>
      {/* Cockpit canopy */}
      <mesh position={[1.05, 0.14, 0]} scale={[1.25, 0.72, 0.88]}>
        <sphereGeometry args={[0.27, 20, 16]} />
        <meshStandardMaterial color={GLASS} metalness={0.85} roughness={0.12} />
      </mesh>
      {/* Main swept wings */}
      <mesh position={[0.1, -0.06, 1.15]} rotation={[0, 0.28, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.72, 0.07, 2.1]} />
        <meshStandardMaterial color={HULL_LIGHT} metalness={0.35} roughness={0.3} />
      </mesh>
      <mesh position={[0.1, -0.06, -1.15]} rotation={[0, -0.28, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.72, 0.07, 2.1]} />
        <meshStandardMaterial color={HULL_LIGHT} metalness={0.35} roughness={0.3} />
      </mesh>
      {/* Winglets */}
      <mesh position={[-0.22, 0.14, 2.16]} rotation={[0.12, 0.2, 0.2]}>
        <boxGeometry args={[0.3, 0.36, 0.05]} />
        <meshStandardMaterial color={ACCENT} metalness={0.2} roughness={0.38} />
      </mesh>
      <mesh position={[-0.22, 0.14, -2.16]} rotation={[-0.12, -0.2, 0.2]}>
        <boxGeometry args={[0.3, 0.36, 0.05]} />
        <meshStandardMaterial color={ACCENT} metalness={0.2} roughness={0.38} />
      </mesh>
      {/* Engines */}
      <mesh position={[0.28, -0.22, 0.78]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.13, 0.12, 0.56, 20]} />
        <meshStandardMaterial color={HULL_DARK} metalness={0.65} roughness={0.32} />
      </mesh>
      <mesh position={[0.28, -0.22, -0.78]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.13, 0.12, 0.56, 20]} />
        <meshStandardMaterial color={HULL_DARK} metalness={0.65} roughness={0.32} />
      </mesh>
      {/* Tail fin */}
      <mesh position={[-1.18, 0.42, 0]} rotation={[0, 0, 0.38]} castShadow>
        <boxGeometry args={[0.62, 0.82, 0.07]} />
        <meshStandardMaterial color={ACCENT} metalness={0.25} roughness={0.35} />
      </mesh>
      {/* Horizontal stabilizers */}
      <mesh position={[-1.2, 0.06, 0]} castShadow>
        <boxGeometry args={[0.42, 0.05, 1.38]} />
        <meshStandardMaterial color={HULL_LIGHT} metalness={0.35} roughness={0.3} />
      </mesh>
    </group>
  );
}

function TrainConcept() {
  return (
    <group position={[0, -0.1, 0]}>
      {/* Track bed */}
      <mesh position={[0, -0.52, 0]} receiveShadow>
        <boxGeometry args={[4.4, 0.1, 0.92]} />
        <meshStandardMaterial color="#374151" roughness={0.9} metalness={0.1} />
      </mesh>
      <mesh position={[0, -0.45, 0.28]}>
        <boxGeometry args={[4.4, 0.05, 0.05]} />
        <meshStandardMaterial color={TRIM} metalness={0.8} roughness={0.28} />
      </mesh>
      <mesh position={[0, -0.45, -0.28]}>
        <boxGeometry args={[4.4, 0.05, 0.05]} />
        <meshStandardMaterial color={TRIM} metalness={0.8} roughness={0.28} />
      </mesh>
      {/* Locomotive chassis */}
      <mesh position={[0, -0.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 0.22, 0.82]} />
        <meshStandardMaterial color={HULL_DARK} metalness={0.5} roughness={0.45} />
      </mesh>
      {/* Main body */}
      <mesh position={[-0.1, 0.22, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.0, 0.72, 0.86]} />
        <meshStandardMaterial color={HULL_LIGHT} metalness={0.3} roughness={0.32} />
      </mesh>
      {/* Aerodynamic nose */}
      <mesh position={[1.45, 0.14, 0]} rotation={[0, 0, -0.35]} castShadow>
        <boxGeometry args={[0.56, 0.6, 0.84]} />
        <meshStandardMaterial color={ACCENT} metalness={0.25} roughness={0.35} />
      </mesh>
      {/* Brand stripe */}
      <mesh position={[-0.1, 0.02, 0]}>
        <boxGeometry args={[3.04, 0.14, 0.88]} />
        <meshStandardMaterial color={ACCENT} metalness={0.2} roughness={0.38} />
      </mesh>
      {/* Windshield */}
      <mesh position={[1.38, 0.36, 0]} rotation={[0, 0, -0.32]}>
        <boxGeometry args={[0.28, 0.24, 0.72]} />
        <meshStandardMaterial color={GLASS} metalness={0.85} roughness={0.1} />
      </mesh>
      {/* Side windows */}
      {[-0.95, -0.35, 0.25, 0.85].map((x) => (
        <mesh key={x} position={[x, 0.3, 0]}>
          <boxGeometry args={[0.42, 0.22, 0.88]} />
          <meshStandardMaterial color={GLASS} metalness={0.85} roughness={0.12} />
        </mesh>
      ))}
      {/* Bogies & wheels */}
      {[-1.1, -0.65, 0.65, 1.1].map((x) => (
        <group key={x} position={[x, -0.35, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.14, 0.14, 0.68, 20]} />
            <meshStandardMaterial color={HULL_DARK} metalness={0.7} roughness={0.35} />
          </mesh>
        </group>
      ))}
      {/* Roof pod */}
      <mesh position={[-0.1, 0.62, 0]} castShadow>
        <boxGeometry args={[2.1, 0.1, 0.56]} />
        <meshStandardMaterial color={HULL_MID} metalness={0.4} roughness={0.4} />
      </mesh>
    </group>
  );
}

function ShipConcept() {
  return (
    <group position={[0, -0.1, 0]}>
      {/* Water plane */}
      <mesh position={[0, -0.32, 0]} receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.5, 48]} />
        <meshStandardMaterial color="#1E3A5F" metalness={0.45} roughness={0.25} transparent opacity={0.85} />
      </mesh>
      {/* Lower hull */}
      <mesh position={[0, -0.14, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.0, 0.32, 0.92]} />
        <meshStandardMaterial color={ACCENT} metalness={0.25} roughness={0.45} />
      </mesh>
      {/* Upper hull */}
      <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.15, 0.28, 0.96]} />
        <meshStandardMaterial color={HULL_DARK} metalness={0.4} roughness={0.38} />
      </mesh>
      {/* Bow wedge */}
      <mesh position={[1.76, 0.04, 0]} rotation={[0, Math.PI / 4, 0]} scale={[1, 0.95, 1]} castShadow>
        <boxGeometry args={[0.66, 0.58, 0.66]} />
        <meshStandardMaterial color={HULL_DARK} metalness={0.4} roughness={0.38} />
      </mesh>
      {/* Main superstructure */}
      <mesh position={[-0.62, 0.54, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.05, 0.56, 0.78]} />
        <meshStandardMaterial color={HULL_LIGHT} metalness={0.2} roughness={0.36} />
      </mesh>
      {/* Navigation bridge */}
      <mesh position={[-0.45, 0.94, 0]} castShadow>
        <boxGeometry args={[0.72, 0.28, 1.06]} />
        <meshStandardMaterial color={HULL_LIGHT} metalness={0.2} roughness={0.32} />
      </mesh>
      {/* Bridge wrap-around glass */}
      <mesh position={[-0.43, 0.96, 0]}>
        <boxGeometry args={[0.74, 0.13, 1.08]} />
        <meshStandardMaterial color={GLASS} metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Funnel */}
      <mesh position={[-0.95, 0.98, 0]} castShadow>
        <boxGeometry args={[0.3, 0.48, 0.34]} />
        <meshStandardMaterial color={ACCENT} metalness={0.2} roughness={0.4} />
      </mesh>
      {/* Cargo deck modules */}
      <mesh position={[0.42, 0.42, 0.18]} castShadow>
        <boxGeometry args={[0.78, 0.28, 0.32]} />
        <meshStandardMaterial color={HULL_MID} metalness={0.3} roughness={0.45} />
      </mesh>
      <mesh position={[0.42, 0.42, -0.18]} castShadow>
        <boxGeometry args={[0.78, 0.28, 0.32]} />
        <meshStandardMaterial color={TRIM} metalness={0.25} roughness={0.48} />
      </mesh>
      {/* Radar mast */}
      <mesh position={[-0.45, 1.24, 0]}>
        <cylinderGeometry args={[0.03, 0.04, 0.42, 12]} />
        <meshStandardMaterial color={TRIM} metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  );
}

function CarConcept() {
  return (
    <group position={[0, -0.08, 0]}>
      {/* Ground shadow disc */}
      <mesh position={[0, -0.45, 0]} receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.1, 48]} />
        <meshStandardMaterial color="#1F242D" metalness={0.15} roughness={0.75} />
      </mesh>
      {/* Lower body */}
      <mesh position={[0, -0.04, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.9, 0.42, 1.24]} />
        <meshStandardMaterial color={HULL_LIGHT} metalness={0.55} roughness={0.24} />
      </mesh>
      {/* Accent splitter */}
      <mesh position={[1.42, -0.2, 0]}>
        <boxGeometry args={[0.16, 0.1, 1.26]} />
        <meshStandardMaterial color={ACCENT} metalness={0.3} roughness={0.35} />
      </mesh>
      {/* Cabin greenhouse */}
      <mesh position={[-0.14, 0.32, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.52, 0.38, 1.06]} />
        <meshStandardMaterial color={GLASS} metalness={0.9} roughness={0.08} />
      </mesh>
      {/* Roof cap */}
      <mesh position={[-0.16, 0.52, 0]} castShadow>
        <boxGeometry args={[1.22, 0.08, 1.02]} />
        <meshStandardMaterial color={HULL_LIGHT} metalness={0.5} roughness={0.26} />
      </mesh>
      {/* Racing stripe */}
      <mesh position={[0.78, 0.18, 0]}>
        <boxGeometry args={[1.22, 0.04, 0.24]} />
        <meshStandardMaterial color={ACCENT} metalness={0.25} roughness={0.35} />
      </mesh>
      {/* Rear spoiler */}
      <mesh position={[-1.34, 0.34, 0]} castShadow>
        <boxGeometry args={[0.24, 0.05, 1.22]} />
        <meshStandardMaterial color={HULL_DARK} metalness={0.5} roughness={0.35} />
      </mesh>
      {/* Headlights */}
      <mesh position={[1.46, 0.04, 0.42]}>
        <boxGeometry args={[0.04, 0.1, 0.26]} />
        <meshStandardMaterial color="#FFFFFF" emissive="#FFF4E6" emissiveIntensity={1.2} />
      </mesh>
      <mesh position={[1.46, 0.04, -0.42]}>
        <boxGeometry args={[0.04, 0.1, 0.26]} />
        <meshStandardMaterial color="#FFFFFF" emissive="#FFF4E6" emissiveIntensity={1.2} />
      </mesh>
      {/* Wheels */}
      {[
        [0.92, -0.22, 0.64],
        [0.92, -0.22, -0.64],
        [-0.92, -0.22, 0.64],
        [-0.92, -0.22, -0.64],
      ].map(([x, y, z], idx) => (
        <group key={idx} position={[x, y, z]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.24, 0.24, 0.18, 24]} />
            <meshStandardMaterial color="#18181B" roughness={0.85} metalness={0.1} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.13, 0.13, 0.2, 16]} />
            <meshStandardMaterial color={TRIM} metalness={0.8} roughness={0.22} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function SpaceConcept() {
  return (
    <group position={[0, 0.05, 0]} rotation={[0.22, -0.4, 0.18]}>
      {/* Central core module */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.42, 0.42, 1.5, 24]} />
        <meshStandardMaterial color={HULL_LIGHT} metalness={0.6} roughness={0.25} />
      </mesh>
      {/* Command capsule cone */}
      <mesh position={[0, 1.05, 0]} castShadow>
        <coneGeometry args={[0.42, 0.64, 24]} />
        <meshStandardMaterial color={HULL_DARK} metalness={0.55} roughness={0.32} />
      </mesh>
      {/* Docking ring accent */}
      <mesh position={[0, 0.72, 0]}>
        <torusGeometry args={[0.43, 0.045, 16, 32]} />
        <meshStandardMaterial color={ACCENT} metalness={0.35} roughness={0.35} />
      </mesh>
      {/* Service ring */}
      <mesh position={[0, -0.68, 0]}>
        <cylinderGeometry args={[0.46, 0.44, 0.22, 24]} />
        <meshStandardMaterial color={HULL_MID} metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Engine bell */}
      <mesh position={[0, -1.04, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.34, 0.52, 24]} />
        <meshStandardMaterial color={HULL_DARK} metalness={0.75} roughness={0.28} />
      </mesh>
      {/* Solar arrays */}
      <mesh position={[1.38, 0, 0]} castShadow>
        <boxGeometry args={[1.65, 0.04, 0.72]} />
        <meshStandardMaterial color="#1E3A8A" metalness={0.72} roughness={0.2} />
      </mesh>
      <mesh position={[-1.38, 0, 0]} castShadow>
        <boxGeometry args={[1.65, 0.04, 0.72]} />
        <meshStandardMaterial color="#1E3A8A" metalness={0.72} roughness={0.2} />
      </mesh>
      {/* Truss booms */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.04, 0.04, 4.4, 12]} />
        <meshStandardMaterial color={TRIM} metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Observation cupola */}
      <mesh position={[0, 0.2, 0.42]}>
        <sphereGeometry args={[0.14, 18, 16]} />
        <meshStandardMaterial color={GLASS} metalness={0.9} roughness={0.08} />
      </mesh>
    </group>
  );
}

function TruckConcept() {
  return (
    <group position={[0, -0.1, 0]}>
      {/* Ground disc */}
      <mesh position={[0, -0.52, 0]} receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.35, 48]} />
        <meshStandardMaterial color="#1F242D" roughness={0.85} metalness={0.1} />
      </mesh>
      {/* Trailer box */}
      <mesh position={[-0.58, 0.28, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.3, 1.08, 0.96]} />
        <meshStandardMaterial color={HULL_LIGHT} metalness={0.25} roughness={0.36} />
      </mesh>
      {/* Trailer brand stripe */}
      <mesh position={[-0.58, 0.22, 0]}>
        <boxGeometry args={[2.32, 0.16, 0.98]} />
        <meshStandardMaterial color={ACCENT} metalness={0.2} roughness={0.38} />
      </mesh>
      {/* Chassis frame */}
      <mesh position={[0, -0.26, 0]} castShadow>
        <boxGeometry args={[3.4, 0.14, 0.72]} />
        <meshStandardMaterial color={HULL_DARK} metalness={0.5} roughness={0.48} />
      </mesh>
      {/* Cab body */}
      <mesh position={[1.18, 0.18, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.96, 0.86, 0.94]} />
        <meshStandardMaterial color={ACCENT} metalness={0.32} roughness={0.34} />
      </mesh>
      {/* Cab windshield */}
      <mesh position={[1.64, 0.34, 0]}>
        <boxGeometry args={[0.08, 0.34, 0.82]} />
        <meshStandardMaterial color={GLASS} metalness={0.9} roughness={0.08} />
      </mesh>
      {/* Side mirrors */}
      <mesh position={[1.48, 0.3, 0.56]}>
        <boxGeometry args={[0.08, 0.22, 0.08]} />
        <meshStandardMaterial color={HULL_DARK} roughness={0.4} />
      </mesh>
      <mesh position={[1.48, 0.3, -0.56]}>
        <boxGeometry args={[0.08, 0.22, 0.08]} />
        <meshStandardMaterial color={HULL_DARK} roughness={0.4} />
      </mesh>
      {/* Heavy axles / wheels */}
      {[-1.32, -0.82, 0.82, 1.38].map((x) => (
        <mesh key={x} position={[x, -0.32, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.2, 0.2, 1.0, 20]} />
          <meshStandardMaterial color="#18181B" roughness={0.88} metalness={0.1} />
        </mesh>
      ))}
    </group>
  );
}

function OceanConcept() {
  return (
    <group position={[0, 0.02, 0]}>
      {/* Subsea floor ring */}
      <mesh position={[0, -0.66, 0]} receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.1, 48]} />
        <meshStandardMaterial color="#0F2942" roughness={0.7} metalness={0.2} />
      </mesh>
      {/* Submersible pressure hull */}
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <capsuleGeometry args={[0.42, 1.45, 16, 28]} />
        <meshStandardMaterial color={ACCENT} metalness={0.35} roughness={0.32} />
      </mesh>
      {/* Acrylic observation dome */}
      <mesh position={[1.05, 0, 0]}>
        <sphereGeometry args={[0.38, 24, 20]} />
        <meshStandardMaterial color="#38BDF8" metalness={0.6} roughness={0.1} transparent opacity={0.82} />
      </mesh>
      {/* Conning hatch */}
      <mesh position={[0.1, 0.46, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.24, 0.36, 20]} />
        <meshStandardMaterial color={HULL_LIGHT} metalness={0.35} roughness={0.32} />
      </mesh>
      {/* Rear shroud ring */}
      <mesh position={[-1.12, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.26, 0.055, 16, 28]} />
        <meshStandardMaterial color={HULL_DARK} metalness={0.65} roughness={0.32} />
      </mesh>
      {/* Stabilizing dive planes */}
      <mesh position={[-0.78, 0, 0]} castShadow>
        <boxGeometry args={[0.38, 0.06, 1.46]} />
        <meshStandardMaterial color={HULL_DARK} metalness={0.5} roughness={0.38} />
      </mesh>
      <mesh position={[0.42, -0.1, 0]} castShadow>
        <boxGeometry args={[0.28, 0.05, 1.18]} />
        <meshStandardMaterial color={TRIM} metalness={0.55} roughness={0.34} />
      </mesh>
      {/* Twin side lamp pods */}
      <mesh position={[0.72, -0.26, 0.44]}>
        <sphereGeometry args={[0.09, 14, 14]} />
        <meshStandardMaterial color="#FFFFFF" emissive="#BAE6FD" emissiveIntensity={1.4} />
      </mesh>
      <mesh position={[0.72, -0.26, -0.44]}>
        <sphereGeometry args={[0.09, 14, 14]} />
        <meshStandardMaterial color="#FFFFFF" emissive="#BAE6FD" emissiveIntensity={1.4} />
      </mesh>
    </group>
  );
}
