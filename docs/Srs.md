# Software Requirements Specification (SRS)

## 1. Purpose
Build a separate, responsive website that showcases Sun Info Media's simulator portfolio through interactive 3D models and structured product information. The site is intended for visitors, customers, institutions, and prospective partners to explore simulators and submit enquiries.

## 2. Scope
Included:
- Public-facing website and simulator catalogue.
- Seven simulator categories: Flight, Train, Ship, Car, Space, Truck, Ocean.
- Individual simulator detail pages.
- Interactive browser-based 3D model viewing (GLB/glTF primary adapter).
- Images/video and structured information.
- Enquiry/contact calls to action.
- Responsive, accessible UI.
- Data-driven content structure and documentation.

Not included unless separately approved:
- Live simulator control or telemetry.
- User accounts, booking, payments, LMS, or admin CMS.
- Real-time hardware integration.
- AR/VR mode or multiplayer.
- Public upload portal for arbitrary model files.

## 3. Functional requirements
- FR-01 Landing page: company branding, clear introduction, featured simulator 3D showcase, all seven category links, and enquiry CTA.
- FR-02 Simulator catalogue: list published simulator records with category filters and text search plus useful empty state.
- FR-03 Simulator detail: unique route (`/simulators/:slug`) displaying interactive 3D viewer, overview, features, verified specifications, applications, gallery/video, and enquiry CTA; hide unavailable sections gracefully.
- FR-04 3D viewer: load configured 3D asset, show progress, orbit/zoom/pan/reset/fullscreen controls, optional auto-rotate (off by default), poster/static fallback, and clear error states.
- FR-05 Model format flexibility: GLB/glTF baseline; graceful rejection and explanation for unsupported formats.
- FR-06 Data-driven content: centralized typed schema in `src/types/simulator.ts`, validation in `src/data/simulator.schema.ts`, and records in `src/data/simulators.ts`.
- FR-07 Enquiry: clear enquiry action without fabricated contact info.
- FR-08 Responsive behaviour: mobile, tablet, laptop, desktop, and ultrawide.
- FR-09 Accessibility: semantic HTML, keyboard navigation, visible focus states, reduced-motion support, WCAG 2.2 AA contrast practices.
- FR-10 SEO and sharing: route-specific document title, meta description, Open Graph tags, readable URLs.

## 4. Acceptance criteria
- All seven categories appear in the catalogue and have dedicated detail routes.
- Interactive GLB/glTF viewer works with sample/fallback procedural preview geometry clearly labelled when no `.glb` is supplied yet, AND supports real `.glb`/`.gltf` URLs immediately.
- Missing, corrupt, or unsupported model paths render graceful fallback UI without crashing.
- Search and category filters work cleanly.
- No fabricated specifications, dimensions, DOF counts, certifications, or claims are presented as facts.
- Lint, typecheck, tests, and production build pass.
