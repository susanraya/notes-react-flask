# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### PLAN-EPIC-001 · approved · source: planning:EPIC-001

App Access and Platform: instant, account-free entry from any modern browser on desktop or mobile, as a free responsive web app.

Open the notes app instantly with no account, login, or sign-up, from any modern browser on desktop or mobile. The app is a responsive web application and is entirely free with no payments, billing, or paid plans.

**Related:** US-001, US-002, US-003

### PLAN-EPIC-002 · approved · source: planning:EPIC-002

Creating and Editing Notes: core authoring experience for plain-text-only notes, with edits bumping most-recent-activity order.

The core authoring experience: create new plain-text notes and edit existing ones. Notes are plain, unformatted text only -- no titles, rich text, bold, or checklists. Editing a note updates its most-recent-activity timestamp so it rises to the top of the list.

**Related:** US-004, US-005

### PLAN-EPIC-003 · approved · source: planning:EPIC-003

Viewing, Listing and Deleting Notes: single flat list by recent activity, with no folders/tags, and note deletion.

View all notes in one flat list ordered by most recent activity (created or edited), with no folders, tags, or categories. Users can delete notes they no longer need. Covers the read and organise experience for a single user with a modest volume of notes.

**Related:** US-006, US-007

### PLAN-EPIC-004 · approved · source: planning:EPIC-004

Searching Notes: live-filtering the flat list as the user types, matching note content, entirely on local data.

Find notes quickly by live-filtering the flat list as the user types, matching text within note contents. Search operates entirely on locally stored notes.

**Related:** US-008

### PLAN-EPIC-005 · approved · source: planning:EPIC-005

Local Storage and Persistence: notes live only in browser storage, surviving reloads/restarts, with no server copy or cross-device access, and that limitation is disclosed to the user.

Notes are stored only in this device's browser storage (IndexedDB/localStorage) and survive page reloads and browser restarts on the same device and browser. There is no server-side storage of note content, no cloud sync, and no cross-device access. Clearing browser data erases the notes. These stories make the data residency outcomes and their limits explicit.

**Related:** US-009, US-010, US-011
<!-- sdlc:auto:end narrative -->
