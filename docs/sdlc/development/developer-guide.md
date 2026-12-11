# Developer Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start status -->
_Up to date._
<!-- sdlc:auto:end status -->

<!-- sdlc:auto:start source -->
Generated from commit `44a775b` · model `claude-sonnet-5`
<!-- sdlc:auto:end source -->

<!-- sdlc:auto:start overview -->
This repository is a Quorq AI SDLC-generated personal notes app: a React 19 + Vite single-page frontend (currently running on seeded sample data, with no login) paired with a Flask 3.0 backend that currently only exposes a health check, since no backend architecture had been approved yet. The approved stack is React/Flask/PostgreSQL on AWS, but locally the backend defaults to SQLite so it runs with no database server required, and docker-compose only provisions Postgres for when that architecture is built out.
<!-- sdlc:auto:end overview -->

<!-- sdlc:auto:start prerequisites -->
- Node.js (for Vite 6 / React 19 frontend tooling)
- Python 3.12 (matches backend/Dockerfile base image)
- pip
- Docker and Docker Compose (optional, for the Postgres service in docker-compose.yml)
<!-- sdlc:auto:end prerequisites -->

<!-- sdlc:auto:start setup -->
1. Clone the repository
2. cd frontend && npm install
3. cd backend && pip install -r requirements.txt
4. (Optional) copy .env.example to .env and fill in any required values before running against a real deployment
5. (Optional) docker compose up -d to start the Postgres 16 database defined in docker-compose.yml, then set DATABASE_URL to point the backend at it instead of the default SQLite file
<!-- sdlc:auto:end setup -->

<!-- sdlc:auto:start run -->
| Name | Command | Description |
|---|---|---|
| frontend dev | `npm run dev` | Starts the Vite dev server for the React SPA (run from frontend/) |
| frontend build | `npm run build` | Bundles the app for production; does not run a typecheck (run from frontend/) |
| frontend preview | `npm run preview` | Serves the production build locally (run from frontend/) |
| gen:api | `npm run gen:api` | Exports the backend's OpenAPI spec and regenerates the typed frontend API client/schema |
| backend run | `flask --app app run --debug` | Starts the Flask app with auto-reload (run from backend/) |
<!-- sdlc:auto:end run -->

<!-- sdlc:auto:start structure -->
| Path | Purpose |
|---|---|
| `frontend/` | React 19 + Vite SPA; approved screens running on seeded data |
| `frontend/src/api` | Generated OpenAPI client (client.ts) and schema (schema.ts) used for all backend calls |
| `frontend/src/blocks` | Reusable page/UI building blocks (forms, lists, tables, theme) screens are composed from |
| `frontend/src/lib` | Shared app utilities: API base URL/session token handling, navigation, icons, UI helpers |
| `frontend/e2e` | Playwright end-to-end acceptance specs and support helpers |
| `backend/` | Flask service; application factory, models, routes, tests |
| `backend/app` | Flask app factory (__init__.py), SQLAlchemy engine/session (database.py), models (models.py), route stubs |
| `backend/app/routes` | Blueprints, one per architecture component that owns endpoints (currently empty scaffold) |
| `backend/tests` | Pytest unit and integration tests, including the health check integration test |
| `backend/scripts` | export_openapi.py, used to produce the OpenAPI spec consumed by the frontend's gen:api script |
| `.devcontainer/` | VS Code devcontainer configuration |
| `docker-compose.yml` | Defines the Postgres 16 database service for local use |
<!-- sdlc:auto:end structure -->

<!-- sdlc:auto:start conventions -->
- Flask app built via an application factory (create_app) in backend/app/__init__.py
- SQLAlchemy models inherit from a shared Base in app/database.py; Base.metadata.create_all runs on startup (no migrations yet)
- Backend endpoints are organized as one Flask blueprint per architecture component in app/routes, with one stub view per declared API endpoint
- Backend reads configuration from environment variables with safe local fallbacks (DATABASE_URL defaults to SQLite, ALLOWED_ORIGINS defaults to the Vite dev server origins)
- Frontend never calls fetch directly; all API calls go through the generated client in src/api/client.ts, kept in sync via npm run gen:api
- Frontend session token (from /auth/login) is persisted in localStorage via helpers in src/lib/api.ts, sent as a bearer token ahead of the shared project bearer
- Vitest component tests live beside the components they test under src/; Playwright specs live in e2e/
- JUnit XML test reports are written to a fixed reports/junit/ folder on every test run (frontend and backend) for the platform's test dashboard
- Linting: ESLint (frontend) and ruff (backend) are the enforced gates; Prettier formats the frontend
<!-- sdlc:auto:end conventions -->

<!-- sdlc:auto:start testing -->
| Name | Command | Description |
|---|---|---|
| frontend unit tests | `npm test` | Runs Vitest component tests under src/ with coverage reporting (run from frontend/) |
| frontend e2e tests | `npm run test:e2e` | Runs Playwright acceptance tests from e2e/, booting the backend and frontend preview automatically unless E2E_BASE_URL is set (run from frontend/) |
| frontend lint | `npm run lint` | Runs ESLint over the frontend app (run from frontend/) |
| backend tests | `pytest` | Runs backend unit and integration tests, writing a JUnit report (run from backend/) |
| backend lint | `ruff check .` | Lints the backend Python code (run from backend/) |
<!-- sdlc:auto:end testing -->

<!-- sdlc:auto:start troubleshooting -->
| Problem | Solution |
|---|---|
| Frontend API calls are blocked by CORS | Ensure the backend's ALLOWED_ORIGINS env var includes the frontend's origin, or run the frontend on the default Vite dev ports (http://localhost:5173 / http://127.0.0.1:5173) which are allowed by default |
| Backend fails to connect to a database | By default DATABASE_URL is unset and the backend falls back to a local SQLite file (sqlite:///./app.db); only set DATABASE_URL if pointing at the Postgres service started via docker-compose up -d |
| npm run test:e2e can't reach the backend | Without E2E_BASE_URL set, Playwright starts the backend itself from backend/ using .venv/bin/python -m flask --app app run; ensure a backend virtualenv with requirements installed exists at backend/.venv, or set E2E_BASE_URL to a running deployment |
| Frontend API client is out of date with backend routes | Run npm run gen:api from frontend/ to re-export the backend's OpenAPI spec and regenerate src/api/schema.ts |
| npm run build succeeds but the app behaves oddly / tsc fails separately | Run npm run typecheck (tsc --noEmit); the build step intentionally does not typecheck |
<!-- sdlc:auto:end troubleshooting -->
