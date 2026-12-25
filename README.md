# Sun Info Media — Simulator Experience Hub

A standalone, responsive interactive 3D simulator showcase and catalogue for **Sun Info Media** (`https://sunnetwork.co.in/`).

## Features
- **Seven distinct simulator categories:** Flight, Train, Ship, Car, Space, Truck, and Ocean (Ship and Ocean are kept separate).
- **Interactive 3D viewer (`GLB`/`glTF` first):** Lazy-loaded React Three Fiber viewer with orbit, zoom, pan, camera reset, optional auto-rotate (respects `prefers-reduced-motion`), fullscreen, loading progress, WebGL fallback, error boundary, and clear unsupported-format messaging.
- **Data-driven content:** Single typed source of truth at `src/data/simulators.ts` with schema validation in `src/data/simulator.schema.ts`.
- **Transparent placeholders:** Unverified product copy, specifications, and conceptual 3D preview meshes are clearly labelled as placeholders until official assets are supplied.
- **Verified brand palette:** Extracted directly from `public/images/sim-logo.png` (`#FF4E00` orange / `#FFFFFF` white) paired with `Domine` and `Inter` typography confirmed on `sunnetwork.co.in`.

## Getting Started

```bash
npm install
npm run dev
```

## Scripts
- `npm run dev` — Start local Vite development server
- `npm run typecheck` — Run TypeScript strict type checking
- `npm run lint` — Run ESLint
- `npm run test` — Run Vitest unit and component tests
- `npm run build` — Build optimised production bundle (`dist/`)
- `npm run preview` — Preview production build locally

## 3D Model Format Support & Conversion Workflow
- **Supported now:** `.glb` (recommended), `.gltf` (keep `.bin` and texture folders intact).
- **Not enabled by default:** `.obj` + `.mtl`, `.fbx`, `.stl`, `.usdz` (gracefully rejected with conversion guidance until real sample files are provided and tested).
- **Recommended Blender → GLB workflow:**
  1. Import source CAD/DCC model into Blender.
  2. Centre origin, apply scale/rotation (`Ctrl+A`), and orient forward axis consistently (`+Y` up).
  3. Remove hidden geometry and resize textures to 1024–2048 px.
  4. Export via **File → Export → glTF 2.0 (.glb)**.
  5. Place optimised `.glb` files in `public/models/` and set `modelUrl` in `src/data/simulators.ts`.
  6. For large binary assets, enable **Git LFS** or serve from external object storage instead of committing them directly to Git history.

## Deployment
`dist/` is a standard static Vite SPA bundle. Configure your static host (Vercel, Netlify, Cloudflare Pages, Nginx) to rewrite unknown routes to `/index.html` so deep links like `/simulators/flight-simulator` resolve cleanly.

## Documentation
See [`docs/`](./docs/) for:
- `Artifacts.md`
- `Design.md`
- `Agents.md`
- `Srs.md`
- `Implementation.md`
