# Cloud Incident & Task Tracker — Architecture & Design

## Product architecture

The project is a two-workspace Node application. `backend/` owns the Express API, Mongoose schema, persistence adapter, validation, and error handling. `frontend/` is a Vite React single-page dashboard that calls the API through Axios. In development, Vite proxies `/api` to the backend on port 5000; in production, the backend serves `frontend/dist` from one process and one port.

The persistence adapter prefers MongoDB through Mongoose and falls back to a process-local in-memory collection when MongoDB is unavailable. This keeps the preview and screenshot demo usable without weakening the documented MongoDB path. The fallback is intentionally non-durable and is clearly called out in the README.

## Design Movement: Cloudglass Sentinel

A pale glassmorphism operations interface with cool blue surfaces, soft borders, and restrained indigo emphasis. It is calm and trustworthy rather than alarmist, while still making issue state and priority immediately scannable.

### Core Principles

- **Operational clarity:** every issue row exposes title, category, priority, and current state without requiring a detail page.
- **Soft structure:** translucent panels, thin borders, and layered surfaces create hierarchy without heavy visual chrome.
- **Fast state change:** the quick status control is always close to the issue title, with clear loading and confirmation feedback.
- **Responsive calm:** the layout compresses gracefully from a broad command surface into stacked cards on smaller screens.

### Color Philosophy

The base is a quiet cloud white with blue-gray panels to reduce glare during longer operational sessions. Indigo is reserved for interaction and focus, while emerald, amber, and rose are semantic signals for health, attention, and urgency. Saturated colors are used sparingly so that real incidents—not decoration—carry visual weight.

### Layout Paradigm

A left-aligned command rail establishes the product identity and active workspace, while the main canvas uses a wide summary strip followed by a practical issue workbench. The composition avoids a centered marketing grid: it feels like a tool open beside the work it manages.

### Signature Elements

1. A small four-square signal mark paired with a compact wordmark.
2. Frosted metric cards with a subtle diagonal sheen and tiny trend dots.
3. Compact semantic pills that combine text with a colored status dot for fast scanning.

### Interaction Philosophy

Controls are direct and reversible. Filters update the list immediately, edit opens a focused modal that preserves context, and destructive actions require confirmation. Every network operation exposes a clear busy state and a human-readable error message.

### Animation

Use short 160–220ms ease-out transitions for panel hover, modal entrance, filter changes, and button feedback. Add a gentle opacity/translate entrance for the issue workbench only; avoid looping motion except for the small loading spinner so the dashboard remains calm during incidents.

### Typography System

Use Manrope for interface text, with strong weight contrast for headings and compact uppercase micro-labels. Headings use 700–800 weight with slightly tight tracking; body text uses 500 weight and a relaxed 1.5 line-height; metadata uses 11–12px uppercase labels with increased letter spacing.

### Brand Essence

**A calm command center for teams turning cloud noise into resolved work.** Personality: precise, reassuring, responsive.

### Brand Voice

Headlines are concise and operational. CTAs are explicit and action-led. Microcopy explains what happened without blame.

- “Keep the queue moving.”
- “Your operational surface is clear. Add the next issue when it arrives.”

### Wordmark & Logo

The mark is a four-cell signal tile: three cool-blue cells and one indigo cell, suggesting services converging into one operational view. The wordmark is set in a compact, high-weight sans with a small “OPS / 24” eyebrow to distinguish the tool from generic project trackers.

### Signature Brand Color

**Sentinel Indigo — `#4F46E5`**, a controlled blue-violet used for primary actions, active navigation, focus rings, and the key “in progress” signal.
