# Agent Roles & Collaboration Rules

## Primary orchestrator
Owns the end-to-end implementation. Reads all project documents first, inspects the existing repository, creates a task plan, delegates bounded work, integrates changes, and verifies the finished build.

## Brand and UX agent
- Reviews https://sunnetwork.co.in/ and supplied logo/assets.
- Extracts exact colour values only from actual assets.
- Defines design tokens, typography, spacing, and responsive behaviour.
- Ensures the new site is recognisably aligned with the company brand.

## Frontend architecture agent
- Inspects the repository's current framework and conventions before choosing libraries.
- Builds routes, shared layout, navigation, catalogue, detail pages, and responsive components.
- Keeps simulator content data-driven and reusable.

## 3D experience agent
- Implements a reusable 3D viewer and format adapter.
- Prioritises GLB/glTF and documents optional format support.
- Handles controls, camera framing, loading progress, errors, fallbacks, performance, and mobile behaviour.
- Never assumes all 3D formats can be loaded directly in browsers.

## Content/data agent
- Defines the simulator content schema and creates initial records for Flight, Train, Ship, Car, Space, Truck, and Ocean.
- Uses carefully labelled placeholder copy where company-specific facts are missing.
- Does not invent specifications, features, hardware, certifications, or claims.

## QA and accessibility agent
- Tests routes, responsive breakpoints, keyboard navigation, focus states, reduced motion, loading/error states, and broken assets.
- Checks console/build errors, image/model loading, and performance.
- Reports unresolved issues clearly.

## Git/release agent
- Checks repository URL, branch, working tree, remotes, and access before pushing.
- Never force-push or overwrite unrelated work.
- Never commit `.env`, tokens, credentials, private keys, or large unoptimised model files.
- Uses Git LFS or external asset hosting if model assets are too large for normal Git.
- Summarises changed files, commits, branch, and push status.
