# Implementation Plan & Architecture Notes

## Current stack
- **Framework:** React 18 + TypeScript 5.7 + Vite 6
- **Routing:** React Router DOM 7
- **3D Rendering:** Three.js 0.170 + React Three Fiber 8 + Drei 9
- **Icons:** Lucide React
- **Testing:** Vitest 2 + Testing Library + jsdom
- **Linting:** ESLint 9 + typescript-eslint

## Project structure
```text
src/
  components/
    layout/       # SiteHeader, SiteFooter
    simulator/    # SimulatorCard, CategoryIcon
  data/
    simulator.schema.ts  # Categories, format registry, URL & record validation
    simulators.ts        # Single source of truth for all 7 simulator records
  features/
    viewer3d/
      modelAdapter.ts        # Format resolution & WebGL detection
      ModelErrorBoundary.tsx # Graceful error boundary with retry
      proceduralModels.tsx   # Conceptual 3D preview meshes (fallback until .glb supplied)
      SimulatorViewer3D.tsx  # Reusable GLB/glTF viewer with controls & fallbacks
  hooks/
    useDocumentMeta.ts
    useReducedMotion.ts
  pages/
    HomePage.tsx
    CataloguePage.tsx
    SimulatorDetailPage.tsx
    AboutPage.tsx
    ContactPage.tsx
    NotFoundPage.tsx
  styles/
    tokens.css
    global.css
  test/
    setup.ts
    simulators.test.ts
    pages.test.tsx
  types/
    simulator.ts
public/
  images/sim-logo.png
  models/          # Place optimised .glb / .gltf files here
  videos/          # Optional local videos
docs/
  Artifacts.md
  Design.md
  Agents.md
  Srs.md
  Implementation.md
```

## Replacing placeholder 3D models with real assets
1. Convert source CAD/FBX/OBJ/STL assets to optimised **binary glTF 2.0 (`.glb`)**.
   - Recommended Blender workflow: Import source -> Apply Scale/Rotation -> Set origin at base centre -> Remove hidden internal faces -> Bake/resize PBR textures to 1K/2K -> Export as **glTF 2.0 Binary (`.glb`)** with compression if supported.
   - Keep raw source files inside `raw-assets/` (gitignored) or external object storage; use **Git LFS** if `.glb` files exceed ~20 MB.
2. Save the optimised file to `public/models/<slug>.glb` (e.g. `public/models/flight-simulator.glb`).
3. In `src/data/simulators.ts`, set `modelUrl: '/models/flight-simulator.glb'` (and optionally adjust `modelScale`, `modelPosition`, `modelRotation`).
4. The viewer automatically switches from the conceptual preview mesh to the live `GLTF` model with progress bar, orbit/zoom/pan, reset, fullscreen, and error fallback.
