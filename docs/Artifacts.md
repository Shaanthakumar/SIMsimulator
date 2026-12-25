# Project Artifacts

## Project
**Working name:** Sun Info Media (SIM) – Simulator Experience Hub  
**Purpose:** A separate, premium interactive 3D showcase website presenting the company's simulator portfolio. This is a public-facing showcase/catalogue, not an operational simulator-control dashboard.

## Simulator categories
Configurable catalogue entries:
1. Flight Simulator
2. Train Simulator
3. Ship Simulator
4. Car Simulator
5. Space Simulator
6. Truck Simulator
7. Ocean Simulator

Ship and Ocean are maintained as separate categories until the company confirms otherwise.

## Expected deliverables
- Responsive website with landing/overview page.
- Simulator catalogue with category filters and search.
- Dedicated detail page for each simulator.
- Interactive 3D viewer with model loading, orbit/zoom/pan, reset view, fullscreen, loading state, and useful fallback.
- Image/video gallery and information sections for each simulator.
- Contact/enquiry CTA.
- Editable simulator content sourced from structured data (`src/data/simulators.ts`).
- Documentation, setup instructions, 3D conversion workflow, and deployment instructions.
- Git repository integration: `https://github.com/Shaanthakumar/SIMsimulator.git`

## Brand inputs received & pending
- Official Sun Info Media (SIM) logo PNG received and saved at `public/images/sim-logo.png` (224×197 RGBA). Prefer SVG when available for razor-sharp Retina scaling.
- Reference website inspected: `https://sunnetwork.co.in/` (Sun Info Media).
- Exact logo HEX values extracted: `#FF4E00` (primary brand orange), `#FFFFFF` (white).
- Pending owner-supplied assets: verified product copy, real photography/videos, brochures, verified technical specifications, official contact/enquiry email & phone approval, and final 3D model files (`.glb`/`.gltf` recommended).

## Model assets & conversion workflow
Browser-native format adapter (`src/features/viewer3d/modelAdapter.ts`):
- **GLB / glTF (`.glb`, `.gltf`)**: Implemented & primary supported delivery format.
- **OBJ + MTL (`.obj`), FBX (`.fbx`), STL (`.stl`)**: Not yet enabled in bundle until sample source assets are supplied and verified; cleanly reported as unsupported/planned.
- **USDZ (`.usdz`)**: Optional AR export format; outside current core scope.

Recommended Blender → GLB conversion workflow documented in `README.md` and `docs/Implementation.md`.
