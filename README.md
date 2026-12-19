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

## API

`GET /api/issues` accepts optional `status`, `priority`, and `search` query parameters. `POST /api/issues` creates an issue. `PATCH /api/issues/:id` updates issue fields, including quick status changes. `DELETE /api/issues/:id` removes an issue. All errors use the JSON shape `{ "success": false, "error": "..." }`.

## Persistence and known limitations

When `MONGO_URI` is configured and reachable, the app uses MongoDB through the Mongoose `Issue` model. When the variable is absent or MongoDB cannot be reached quickly, the backend starts with a small in-memory preview dataset so the managed preview and screenshots remain usable. In-memory changes disappear when the process restarts; this fallback is not a replacement for MongoDB in production.

This backup version intentionally does not include authentication, multi-user permissions, file attachments, pagination, or a dedicated issue-detail route. Those can be added without changing the core issue API contract.

## Code0 review and verification log

I reviewed the implementation against `requirements.md` and `architecture.md` after writing the source files. I ran `npm install`, built the Vite frontend with `npm run build`, ran the backend API test suite with `npm test`, started the managed development command for the dashboard, and verified the live API with HTTP requests to `/health` and `/api/issues`. I also checked the route manifest at `/manus-routes.json` and reviewed the generated build output. The demo environment uses the documented in-memory fallback because no local MongoDB instance is required to render the preview.
