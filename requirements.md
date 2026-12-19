# Requirements — Cloud Incident & Task Tracker

## Product

Build a clean, responsive full-stack MERN-style application for tracking cloud incidents and operational tasks. The product must be usable in a screenshot and quick demo without requiring a separate authentication flow.

## Backend requirements

- Node.js + Express.js backend with CORS and dotenv.
- Mongoose `Issue` model with title, description, category, priority, status, and createdAt.
- Categories: `Bug`, `Feature`, `Cloud/DevOps`.
- Priorities: `Low`, `Medium`, `High`.
- Statuses: `Open`, `In Progress`, `Resolved`.
- REST routes: list with optional status/priority/search filters, create, patch, and delete.
- Search is case-insensitive across title and description.
- Invalid input and invalid IDs return HTTP 400 with `{ success: false, error: message }`.
- Unknown routes return a clean 404 JSON response.

## Frontend requirements

- React + Vite + Axios frontend.
- Summary counts for Total, Open, In Progress, and Resolved.
- Status, priority, and keyword filters.
- Issue list with title, description, category, priority, quick status dropdown, edit, and delete actions.
- Add/edit modal with required-title and max-length validation, loading states, and API error banners.
- Responsive layout appropriate for screenshots and a quick demo.

## Documentation and delivery

- Root README with description, features, stack, folder structure, setup/run instructions, limitations, and the real verification steps performed.
- `.gitignore` excludes dependencies, environment files, and generated output.
- `frontend/public/manus-routes.json` lists the `/` route.
- `architecture.md` documents the approved Cloudglass Sentinel design and technical architecture.
