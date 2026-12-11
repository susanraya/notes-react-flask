# Sprint Plan

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start sprints -->
## Sprint 1: Sprint 1

Stand up the no-login app shell, Flask/AWS serving, the IndexedDB data layer, and create-note capability

Capacity: 20 points · Committed: 19

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-001 | Story | Open the app with no account or login | 8 | frontend-agent | — |
| ↳ US-001-T1 | Task | Set up Flask app to serve the React build and expose a health endpoint | — | backend-agent | — |
| ↳ US-001-T2 | Task | Scaffold the React 19 SPA shell with no account/login UI | — | frontend-agent | — |
| ↳ US-001-T3 | Task | Configure AWS static hosting and deployment for the SPA and Flask server | — | devops-agent | — |
| US-003 | Story | Use the app completely free of charge | 1 | frontend-agent | US-001 |
| US-004 | Story | Create a plain-text note | 8 | frontend-agent | US-001 |
| ↳ US-004-T1 | Task | Define IndexedDB notes schema and CRUD data layer via Dexie | — | frontend-agent | — |
| ↳ US-004-T2 | Task | Implement create-note UI with empty-note validation | — | frontend-agent | — |
| US-011 | Story | Understand that clearing browser data erases notes | 2 | frontend-agent | US-001 |

## Sprint 2: Sprint 2

Responsive layout, editing, the newest-first list with empty state, and persistence across reloads

Capacity: 20 points · Committed: 18

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-002 | Story | Use the app on desktop and mobile browsers | 5 | frontend-agent | US-001 |
| US-005 | Story | Edit an existing note | 5 | frontend-agent | US-004 |
| US-006 | Story | View notes in a single flat list, newest activity first | 5 | frontend-agent | US-004 |
| US-009 | Story | Persist notes across reloads and browser restarts | 3 | frontend-agent | US-004 |

## Sprint 3: Sprint 3

Delete, live search, and confirmation that note content stays device-only

Capacity: 20 points · Committed: 11

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-007 | Story | Delete a note | 3 | frontend-agent | US-006 |
| US-008 | Story | Live-filter notes by their contents | 5 | frontend-agent | US-006 |
| US-010 | Story | Keep all note content only on this device | 3 | security-agent | US-009 |

## Unscheduled

_Nothing unscheduled._
<!-- sdlc:auto:end sprints -->
