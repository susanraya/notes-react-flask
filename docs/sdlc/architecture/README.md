# Architecture

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Overview

### ARCH-001 · approved · source: architecture:summary

The architecture is a fully client-side notes app: all CRUD, ordering and live search run in-browser against IndexedDB, with a thin Flask server only serving the built SPA and a health check.

Approved v1 architecture. Every product-owner-requested feature (create, edit, delete, newest-first list, live search) runs in React 19 in the browser, with note content stored only in the device's own IndexedDB and never sent to a server -- delivering the 'this device only' privacy and the no-backup accepted risk. A thin Flask 3.0 server exists only to serve the built static app and a health check; PostgreSQL 16 is provisioned as the platform's standard operational backing store, but note content never touches it. No account/login is required; the app is responsive for desktop and mobile and entirely free. Hosted on AWS with the SPA and API on separate origins per the platform's standard deployment pattern.

### ARCH-002 · approved · source: architecture:components:frontend

React 19 single-page app renders the note list, editor and search, performing all note CRUD, ordering and live filtering in-browser.

Component: Notes SPA (React 19). Renders note list, editor, and search UI; performs all CRUD, ordering and live filtering against local storage entirely client-side. Also shows empty and no-match states and a local-only storage explainer to the user.

### ARCH-003 · approved · source: architecture:components:local_store

The browser's own IndexedDB (accessed via Dexie) is the sole, persistent store for note content, timestamps and ordering.

Component: Browser Local Store (IndexedDB via Dexie). Holds all note content, timestamps and ordering; survives page reloads and browser restarts. This is the only place note content is ever written -- it never leaves the device.

### ARCH-004 · approved · source: architecture:components:backend

A thin Flask 3.0 server serves the built SPA and a health endpoint; it never reads, writes or receives note content.

Component: Static/App Server (Flask 3.0). Serves the built SPA static assets and exposes a health endpoint only. No note content ever passes through this server.

### ARCH-005 · approved · source: architecture:components:database

PostgreSQL 16 is provisioned only as the platform's standard operational store; note content is never stored there.

Component: Operational Database (PostgreSQL 16). Platform-standard relational store for the app's own operational needs only. Note content is never stored here, preserving the 'this device only' privacy requirement (NFR-001).

**Related:** NFR-001

### ARCH-006 · approved · source: architecture:critical_paths:create_persist

Creating a note writes it to IndexedDB with timestamps and surfaces it at the top of the list; empty input is rejected.

Critical path: Create and persist a note. User types plain text and saves; a new note with content and created/updated timestamps is written to IndexedDB and appears at the top of the list. Empty input is not persisted.

**Related:** ARCH-002, ARCH-003

### ARCH-007 · approved · source: architecture:critical_paths:edit_reorder

Editing a note updates it in place, refreshes its updated_at timestamp, and moves it to the top of the list.

Critical path: Edit a note and reorder. User opens an existing note, changes its text, and saves; the same record is updated in place, its updated_at timestamp is refreshed, and it moves to the top of the list.

**Related:** ARCH-002, ARCH-003

### ARCH-008 · approved · source: architecture:critical_paths:live_search

Search filters the in-memory note list on every keystroke; clearing the field restores the full newest-first list, and no-match shows a clear message.

Critical path: Live search filtering. As the user types a search term, the in-memory note list is filtered on each keystroke to those whose content matches; clearing the field restores the full newest-first list, and no match shows a clear message.

**Related:** ARCH-002

### ARCH-009 · approved · source: architecture:endpoints

The Flask server exposes exactly two endpoints: a health check and the SPA entry point/static assets.

Endpoints: GET /api/health -- liveness/readiness check for the thin app server used by the deployment, returns a simple status. GET / -- serves the built React SPA entry point and static assets. No other server endpoints exist; no note-content API is exposed.

**Related:** ARCH-004

### ARCH-010 · approved · source: architecture:deployment_nodes

Deployment topology spans three AWS nodes: S3+CloudFront for the SPA, a single-instance Elastic Beanstalk app server, and an RDS PostgreSQL instance.

Deployment nodes: SPA Static Hosting on AWS S3 + CloudFront (static files, React 19 build); App Server on AWS Elastic Beanstalk, single instance (Flask 3.0 on Python 3.12 via gunicorn); Operational Database on AWS RDS for PostgreSQL 16. SPA and API are hosted on separate origins per the platform's standard deployment pattern.

**Related:** ARCH-002, ARCH-004, ARCH-005

### ARCH-011 · approved · source: architecture:technology:frontend

React 19 (built with Vite) was chosen over Vue 3 and Svelte for its wide support, keeping the app cheap to maintain and hand over.

Technology decision: Frontend = React 19 (alternatives considered: Vue 3, Svelte). React 19 drives the entire product -- in-page create/edit/delete, newest-first listing and keystroke-live search filtering -- as a responsive SPA built with Vite, reading its API base URL from VITE_API_BASE_URL. Chosen as the most widely supported option, keeping the app cheap to maintain and hand over.

**Related:** ARCH-002

### ARCH-012 · approved · source: architecture:technology:backend

Flask 3.0 was chosen over Node/Express and Django as a minimal static/health-check server only, keeping server surface and cost low.

Technology decision: Backend = Flask 3.0 (alternatives considered: Node/Express, Django). Flask 3.0 is a thin server that serves the built static SPA and a health endpoint only; it never handles note content, which keeps the server surface and cost minimal.

**Related:** ARCH-004

### ARCH-013 · approved · source: architecture:technology:database

PostgreSQL 16 was chosen over SQLite and MySQL as the platform standard, with note content intentionally excluded to satisfy the 'this device only' requirement.

Technology decision: Database = PostgreSQL 16 (alternatives considered: SQLite, MySQL). Provisioned as the platform's standard operational backing store. Note content never touches it, which is exactly the 'this device only' privacy the product owner asked for (NFR-001).

**Related:** ARCH-005, NFR-001

### ARCH-014 · approved · source: architecture:technology:cloud

AWS was chosen over Azure and GCP to host the static SPA (S3/CloudFront) and the thin Flask server (Elastic Beanstalk) at low cost with global reach.

Technology decision: Cloud = AWS (alternatives considered: Azure, GCP). AWS serves the static SPA via S3/CloudFront and the thin Flask server via Elastic Beanstalk at very low cost, giving a reliable, globally reachable home for a desktop/mobile browser app.

**Related:** ARCH-010
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start building-blocks -->
## Building Block View

| ID | Name | Technology | Responsibility | Depends on |
|---|---|---|---|---|
| frontend | Notes SPA | React 19 | React single-page app that renders the note list, editor and search, and performs all note CRUD, ordering and live filtering in-browser against local storage; shows empty and no-match states and the local-only storage explainer. | local_store |
| local_store | Browser Local Store | IndexedDB (browser, via Dexie) | The device's own IndexedDB where all note content, timestamps and ordering live; survives page reloads and browser restarts and is the only place note content is ever written. | — |
| backend | Static/App Server | Flask 3.0 | Thin Flask server that serves the built SPA static assets and exposes a health endpoint; it never reads, writes or receives note content. | database |
| database | Operational Database | PostgreSQL 16 | Platform-standard relational store for the app's own operational needs only; note content is never stored here, preserving the 'this device only' privacy. | — |

```mermaid
graph TD
  c_frontend["Notes SPA"]
  c_local_store["Browser Local Store"]
  c_backend["Static/App Server"]
  c_database["Operational Database"]
  c_frontend --> c_local_store
  c_backend --> c_database
```
<!-- sdlc:auto:end building-blocks -->

<!-- sdlc:auto:start runtime -->
## Runtime View

### Create and persist a note

User types plain text and saves; a new note with content and created/updated timestamps is written to IndexedDB and appears at the top of the list. Empty input is not persisted.

- **Components:** frontend, local_store
- **Modules:** NoteEditor, notesRepository, notesStore
- **Key functions:** createNote(content), putNote(note), listNotesByRecency()

```mermaid
sequenceDiagram
  participant User
  participant UI as React UI
  participant Store as IndexedDB
  User->>UI: Type plain text and save
  UI->>UI: Reject if content is empty
  UI->>Store: putNote(id, content, createdAt, updatedAt)
  Store-->>UI: Saved
  UI->>Store: listNotesByRecency()
  Store-->>UI: Notes newest-first
  UI-->>User: New note shown at top of list
```

### Edit a note and reorder

User opens an existing note, changes its text, and saves; the same record is updated in place, its updated_at timestamp is refreshed, and it moves to the top of the list.

- **Components:** frontend, local_store
- **Modules:** NoteEditor, notesRepository
- **Key functions:** updateNote(id, content), touchUpdatedAt(id), listNotesByRecency()

```mermaid
sequenceDiagram
  participant User
  participant UI as React UI
  participant Store as IndexedDB
  User->>UI: Open note and change text
  UI->>Store: updateNote(id, content, updatedAt)
  Store-->>UI: Updated in place
  UI->>Store: listNotesByRecency()
  Store-->>UI: Notes newest-first
  UI-->>User: Edited note moved to top
```

### Live search filtering

As the user types a search term, the in-memory note list is filtered on each keystroke to those whose content matches; clearing the field restores the full newest-first list, and no match shows a clear message.

- **Components:** frontend, local_store
- **Modules:** SearchBar, NoteList, searchFilter
- **Key functions:** onSearchChange(term), filterByContent(notes, term), renderEmptyOrNoMatch(state)

```mermaid
sequenceDiagram
  participant User
  participant UI as React UI
  participant Store as IndexedDB
  User->>UI: Open app
  UI->>Store: listNotesByRecency()
  Store-->>UI: All notes newest-first
  User->>UI: Type a search term
  UI->>UI: filterByContent(notes, term) on each keystroke
  UI-->>User: Filtered list or no-matching-notes message
  User->>UI: Clear search field
  UI-->>User: Full newest-first list returns
```
<!-- sdlc:auto:end runtime -->

<!-- sdlc:auto:start deployment-view -->
## Deployment View

| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| SPA Static Hosting | AWS S3 + CloudFront | Static files (React 19 build) | CDN edge caching, serverless | dev |
| App Server | AWS Elastic Beanstalk (single instance) | Flask 3.0 on Python 3.12 (gunicorn) | Single small instance; single user | dev |
| Operational Database | AWS RDS for PostgreSQL 16 | PostgreSQL 16 | Single small instance (db.t-class) | dev |

| Source | Target | Protocol |
|---|---|---|
| SPA Static Hosting | App Server | HTTPS |
| App Server | Operational Database | TCP/TLS (5432) |

```mermaid
graph LR
  n_SPA_Static_Hosting["SPA Static Hosting<br/>AWS S3 + CloudFront"]
  n_App_Server["App Server<br/>AWS Elastic Beanstalk (single instance)"]
  n_Operational_Database["Operational Database<br/>AWS RDS for PostgreSQL 16"]
  n_SPA_Static_Hosting -->|"HTTPS"| n_App_Server
  n_App_Server -->|"TCP/TLS (5432)"| n_Operational_Database
```
<!-- sdlc:auto:end deployment-view -->

<!-- sdlc:auto:start decisions -->
## Architecture Decisions

| Layer | Choice | ADR |
|---|---|---|
| Frontend | React 19 | [ADR-0001](adr/frontend.md) |
| Backend | Flask 3.0 | [ADR-0002](adr/backend.md) |
| Database | PostgreSQL 16 | [ADR-0003](adr/database.md) |
| Cloud | AWS | [ADR-0004](adr/cloud.md) |
<!-- sdlc:auto:end decisions -->

<!-- sdlc:auto:start links -->
## Related Documents

- [Data Model](data-model.md)
- [API Specification](api/openapi.yaml)
- [Architecture Decision Records](adr/README.md)
<!-- sdlc:auto:end links -->
