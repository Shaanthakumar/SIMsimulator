# Design System & UX Direction

## Design goal
Create a premium, immersive, technology-led showcase that extends Sun Info Media's brand identity while remaining a distinct standalone simulator experience hub.

## Brand reference & measured assets
- Reference website: `https://sunnetwork.co.in/` (**Sun Info Media**, distinct from Sun TV Network at `sunnetwork.in`).
- Supplied official logo: `public/images/sim-logo.png` (224×197 RGBA PNG).

### Exact colours measured from supplied logo PNG
| Token | HEX | Pixel count | Role |
| --- | --- | --- | --- |
| `--brand-primary` | `#FF4E00` | 30,970 | Primary brand orange (buttons, active tabs, accent bars, highlights) |
| `--brand-on-primary` | `#FFFFFF` | 6,545 | Primary white (logo lettering, high-contrast button text) |

All other PNG colour values were anti-aliasing edge pixels (`#FF4D00`, `#FF420A`, `#FFC2A7`, etc.). Hover/active derivations (`#DF4400`, `#C43B00`) are subtle tonal steps from `#FF4E00`.

### Typography verified from `https://sunnetwork.co.in/`
- **Display / Headings:** `Domine` (400, 600, 700), Georgia serif fallback.
- **UI / Body:** `Inter` (400, 500, 600, 700), system sans-serif fallback.

### Neutral surface tokens (aligned to dark gallery aesthetic)
- Dark stage / 3D gallery background: `#0E1015` / `#14171D` (echoes the dark experiential look of `sunnetwork.co.in` while omitting unrelated neon gradients)
- Light reading surface: `#FFFFFF` / `#F5F6F8`
- Primary ink: `#111318`, secondary ink: `#475061`, muted: `#667085`

### Verified company facts (from `https://sunnetwork.co.in/`)
- **Company Name:** Sun Info Media (`SIM`)
- **Address:** 309, Dr. Rajendra Prasad Road, Tatabad, CBE - 641 012, Tamil Nadu, India
- **Phone:** `+91 77880 03366`
- **Email:** `admin@sunnetwork.info`
- **LinkedIn:** `https://www.linkedin.com/company/suninfomedia/`
- **WhatsApp:** `https://wa.me/917788003366`
- **Existing Simulation Center items listed online:** Car Simulator, Truck Simulator, Indian Train Simulator, Ship Training Simulator, Ocean Simulators Services, Under Ocean Simulator, Space X Engine Simulator, Flight Simulator, Jet Simulator, Mars Rover 3D Simulation.

## Information architecture
- `/` — Overview, hero with interactive featured 3D switcher, 7 category cards, architecture highlights, transparency banner, enquiry CTA.
- `/simulators` — Full catalogue with search, category filter chips, URL query sync, empty state.
- `/simulators/:slug` — Dedicated detail page with lazy-loaded 3D viewer, overview, key features, specifications, applications, optional media gallery, enquiry CTA, related categories.
- `/about` — Platform scope, measured brand palette note, 3D format policy.
- `/contact` — Enquiry bridge to official corporate site (no unverified contact details invented).
- `*` — Branded 404 page.
