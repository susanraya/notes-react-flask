# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Covers frictionless, account-free entry to the app, a responsive layout across desktop and mobile browsers, and confirmation that the app is entirely free.

Goal: let users open the notes app instantly with no account, login, or sign-up, from any modern browser on desktop or mobile, delivered as a responsive web app with no payments, billing, or paid plans.

**Related:** US-001, US-002, US-003

### EPIC-002 · approved · source: planning:EPIC-002

Core authoring: creating new plain-text notes and editing existing ones.

Goal: support creating new plain-text notes and editing existing ones. Notes are plain, unformatted text only (no titles, rich text, bold, or checklists). Editing a note updates its most-recent-activity timestamp so it rises to the top of the list.

**Related:** US-004, US-005

### EPIC-003 · approved · source: planning:EPIC-003

Viewing all notes in one flat, recency-ordered list and deleting notes no longer needed.

Goal: view all notes in one flat list ordered by most recent activity (created or edited), with no folders, tags, or categories, plus the ability to delete unneeded notes, for a single user with a modest data volume.

**Related:** US-006, US-007

### EPIC-004 · approved · source: planning:EPIC-004

Live-filtering the note list by typed search text, matching note contents.

Goal: let users find notes quickly by live-filtering the flat list as they type, matching text within note contents. Search operates entirely on locally stored notes.

**Related:** US-008

### EPIC-005 · approved · source: planning:EPIC-005

Local-only persistence of notes in the browser, with explicit limits on data residency and loss.

Goal: store notes only in this device's browser storage (IndexedDB/localStorage), surviving page reloads and browser restarts on the same device/browser. No server-side storage of note content, no cloud sync, no cross-device access. Clearing browser data erases the notes; this entry makes the data residency outcomes and their limits explicit.

**Related:** US-009, US-010, US-011

### SPRINT-1 · approved · source: planning:plan v1:Sprint 1

First sprint stands up the account-free app shell, Flask/AWS serving, the IndexedDB data layer, and create-note capability.

Goal: 'Stand up the no-login app shell, Flask/AWS serving, the IndexedDB data layer, and create-note capability.' Capacity: 20 points. Story-level relation to US-001 and US-004 is inferred from the goal wording; the plan input does not include an explicit per-item sprint field, so other items (e.g. US-002, US-003) could not be confirmed as in or out of this sprint.

**Related:** US-001, US-004

### SPRINT-2 · approved · source: planning:plan v1:Sprint 2

Second sprint delivers the responsive layout, note editing, the newest-first list with empty state, and persistence across reloads.

Goal: 'Responsive layout, editing, the newest-first list with empty state, and persistence across reloads.' Capacity: 20 points. Story-level relation to US-002, US-005, US-006, and US-009 is inferred from the goal wording; no explicit per-item sprint field was provided in the input.

**Related:** US-002, US-005, US-006, US-009

### SPRINT-3 · approved · source: planning:plan v1:Sprint 3

Third sprint covers deletion, live search, and confirming note content stays device-only.

Goal: 'Delete, live search, and confirmation that note content stays device-only.' Capacity: 20 points. Story-level relation to US-007, US-008, and US-010 is inferred from the goal wording; US-003 and US-011 are not mentioned in any sprint goal text, so their sprint assignment could not be determined from the input.

**Related:** US-007, US-008, US-010
<!-- sdlc:auto:end narrative -->
