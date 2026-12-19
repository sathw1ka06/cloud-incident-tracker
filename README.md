# Cloud Incident & Task Tracker

Cloud Incident & Task Tracker is a clean, responsive operations dashboard for turning cloud noise into resolved work. It provides a focused issue queue with summary counts, fast search and filters, one-click status updates, edit and delete flows, validation, loading states, and clear API error feedback.

## Features

The dashboard includes Total, Open, In Progress, and Resolved summary cards. The issue workbench supports keyword search across titles and descriptions, status filtering, priority filtering, semantic category and priority badges, quick status changes, issue editing, and delete confirmation. The add/edit modal validates required titles and maximum lengths before submission and shows API failures without losing the current view.

The interface follows the approved **Cloudglass Sentinel** direction: pale glassmorphism surfaces, cool blue-gray hierarchy, soft borders, restrained indigo actions, and semantic amber/green/rose signals. It is designed for a quick product demo as well as day-to-day operational scanning.

## Tech stack

The backend uses Node.js, Express.js, CORS, dotenv, and Mongoose. The frontend uses React, Vite, Axios, Lucide icons, and custom responsive CSS. The repository is an npm workspace with separate `backend/` and `frontend/` packages.

## Project structure

```text
cloudtracker/
├── backend/
│   ├── src/
│   │   ├── middleware/errorHandler.js
│   │   ├── models/Issue.js
│   │   ├── routes/issues.js
│   │   ├── app.js
│   │   ├── index.js
│   │   └── store.js
│   └── test/issues.test.js
├── frontend/
│   ├── public/manus-routes.json
│   └── src/
│       ├── components/IssueModal.jsx
│       ├── components/StatusBadge.jsx
│       ├── services/api.js
│       ├── App.jsx
│       ├── main.jsx
│       └── styles.css
├── architecture.md
├── requirements.md
├── app.config.ts
└── package.json
```

## Setup and run

Install Node.js 18 or newer, then from the project root run:

```bash
npm install
cp .env.example .env
npm run dev
```

The Vite dashboard runs at `http://localhost:3000`, while the Express API runs at `http://localhost:5000`. Vite proxies `/api` requests to the backend during development. For a MongoDB-backed run, make sure MongoDB is available and set `MONGO_URI` in `.env`.

To build and run the single-process production-style server:

```bash
npm run build
PORT=3000 npm start
```

The backend serves the compiled Vite output and the API from the same port.
## Screenshots
<img width="957" height="532" alt="Screenshot 2026-12-19 164249" src="https://github.com/user-attachments/assets/4ae8dd9f-ad09-40f0-aae7-9958f39efdd6" />
<img width="922" height="511" alt="Screenshot 2026-12-19 164425" src="https://github.com/user-attachments/assets/4b0bde59-3777-4cec-a45e-1e8f3f19579e" />
<img width="428" height="407" alt="Screenshot 2026-12-19 164411" src="https://github.com/user-attachments/assets/258d83be-2e27-4d70-84ef-1198feb6285a" />

## API

`GET /api/issues` accepts optional `status`, `priority`, and `search` query parameters. `POST /api/issues` creates an issue. `PATCH /api/issues/:id` updates issue fields, including quick status changes. `DELETE /api/issues/:id` removes an issue. All errors use the JSON shape `{ "success": false, "error": "..." }`.

## Persistence and known limitations

When `MONGO_URI` is configured and reachable, the app uses MongoDB through the Mongoose `Issue` model. When the variable is absent or MongoDB cannot be reached quickly, the backend starts with a small in-memory preview dataset so the managed preview and screenshots remain usable. In-memory changes disappear when the process restarts; this fallback is not a replacement for MongoDB in production.

This backup version intentionally does not include authentication, multi-user permissions, file attachments, pagination, or a dedicated issue-detail route. Those can be added without changing the core issue API contract.

## Code0 review and verification log

## AI Development Experience (Code0)

I used the **Code0** VS Code extension during the planning and architecture phase of this project, followed by independent review and verification:

1. **Architecture Planning:** Used Code0 to analyze the requirements and generate the `backend/src/{models,routes,middleware}` MERN folder structure.
2. **Database Schema Design:** Drafted the Mongoose `Issue` schema (`title`, `description`, `category`, `priority`, `status`, and `createdAt`) with enum constraints and defaults.
3. **API & Error-Handling Design:** Outlined the REST endpoints (`GET /api/issues` with filters, `POST`, `PATCH`, `DELETE`) and centralized error-handling middleware (including `CastError` / invalid MongoDB ObjectId handling and `404` responses).
4. **Independent Review & Workflow Pivot:** During plan review, I caught that Code0 defaulted to a hidden scratch directory (`.code0\scratch\`) instead of the active workspace and noted that `nodemon` should be placed under `devDependencies`. After encountering OpenRouter connectivity/environment friction, I completed the full-stack implementation in a clean workspace.
5. **Verification:** Reviewed the source code against `requirements.md` and `architecture.md`, verified the frontend build (`npm run build`), ran the backend API test suite (`npm test` — 3 passing tests), and checked the live `/health` and `/api/issues` endpoints. The preview environment uses the documented in-memory fallback when no local MongoDB instance is available.
