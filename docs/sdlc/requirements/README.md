# Product Requirements

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Summary

### REQ-TECH-001 · approved · source: requirements:stack

Technology stack approved by the product owner: Flask 3.0 backend, React 19 frontend, PostgreSQL 16 database, hosted on AWS.

- Backend: Flask 3.0
- Frontend: React 19 -- chosen because the product is almost entirely client-side (create/edit/delete/list/live-search all run against notes in device storage); React supports instant in-page updates (live search-as-you-type) and is widely supported/maintainable across desktop and mobile.
- Database: PostgreSQL 16 -- provisioned only as the platform's standard operational backing store; note content itself never touches it, by design, to preserve 'this device only' privacy.
- Cloud: AWS -- hosting needs are minimal (static files + thin server, single user, no heavy processing); AWS is the platform's standard target and serves the app cheaply to any browser. Design must use exactly this stack, no substitutions.

### REQ-SCOPE-001 · approved · source: requirements:scope

Defines what is in scope (local-only notes CRUD, search, responsive UI, no login, free) and explicitly excludes cross-device sync/cloud backup.

In scope:
- Create plain-text notes
- Single flat list, newest activity first
- Edit an existing note
- Delete a note
- Live search filtering across note contents
- Notes persist across page reloads and browser restarts
- Responsive layout for desktop and mobile
- No account or login required
- Notes stored only in this device's browser storage (IndexedDB/localStorage)
- Plain unformatted text only, no titles
- Completely free, no payments or paid plans

Out of scope -- do not design or build:
- Cross-device sync / cloud backup of notes

### REQ-FEAT-OPENING · approved · source: requirements:feature:Opening the app

Covers frictionless, account-free entry into the app and its free, responsive, no-install nature.

- Open without an account: loading the app's URL goes straight to notes, no register/login prompt, no account or profile controls anywhere (single-user app).
- Responsive web app, no install: layout adapts to screen size for both computer and phone use; no native app required.
- Free to use: every feature usable with no payment, no payment prompts, no upgrade/paid-plan flow.

### REQ-FEAT-WRITING · approved · source: requirements:feature:Writing notes

Covers creating new plain-text notes and editing existing ones in place.

- Create a plain-text note: typed text saved exactly as entered; new note appears at top of list as most recent activity; no title/formatting controls; empty notes are not saved.
- Edit an existing note: user changes plain-text content of an existing note; note updated in place (not duplicated); saving an edit updates most-recent-activity time, moving it to top of list; only plain-text editing available.

### REQ-FEAT-LIST · approved · source: requirements:feature:Note list

Covers the single flat note list, its ordering, empty state, and deletion.

- View notes newest first: single flat list, most recently created/edited note first; no folders, tags, or categories.
- Empty notes state: clear messaging when there are no notes, with guidance on how to create one.
- Delete a note: user deletes and confirms; note permanently removed from list and local storage; remaining notes keep most-recent-activity order.

### REQ-FEAT-SEARCH · approved · source: requirements:feature:Searching notes

Covers live, as-you-type search filtering across note contents.

- Live search across notes: list filters live as user types, matching note content. Clearing the search field restores the full list in most-recent-activity order. A term matching nothing shows a clear 'no matching notes' message instead of an error.

### REQ-FEAT-STORAGE · approved · source: requirements:feature:Saving on this device

Covers local-only persistence of notes and user-facing disclosure of that limitation.

- Notes persist across reloads and restarts: notes remain available with same content and order after page reload or full browser close/reopen on the same device/browser.
- Notes kept only in this browser: note content saved only to this device's browser storage; not visible on another device or browser (no cross-device access).
- Explain local-only storage: in-app info/help states notes are device-only and that clearing browser data erases them; if storage has been cleared, app opens to an empty list without error.

### NFR-001 · approved · source: requirements:NFR-001

Privacy: note content written only to the device's own browser storage, never sent to or stored on any server.

When notes are created, edited, or deleted, content is written only to the device's browser storage and never transmitted to or stored on a server, keeping notes private to the device/browser where they were made.

### NFR-002 · approved · source: requirements:NFR-002

Compatibility: runs as a responsive web app in any modern browser, no native app needed.

The app runs as a responsive web application in any modern desktop or mobile browser, with no native mobile or desktop app to install.

### NFR-003 · approved · source: requirements:NFR-003

Usability: layout must work cleanly on both wide desktop screens and mobile screens.

On a wide desktop screen, note list, note content, and search are usably laid out with no horizontal scrolling or overlapping controls. On mobile, layout reflows to a single-column, touch-friendly view where every control stays reachable and readable.

### NFR-004 · approved · source: requirements:NFR-004

Performance: search must filter the list live, updating with each keystroke.

The note list filters live while the user types a search term, updating with each keystroke rather than only after a separate search action.

### NFR-005 · approved · source: requirements:NFR-005

Scalability: must handle a single user's full note list at hundreds-to-low-thousands volume without error.

The app displays one user's full flat note list without error at the expected volume of hundreds to low-thousands of notes. Target: hundreds to low-thousands of notes.

### NFR-006 · approved · source: requirements:NFR-006

Availability (accepted risk): no backup or recovery mechanism exists for notes.

There is no cloud backup, server-side copy, or cross-device sync of notes. Because notes live only in the device's browser storage, clearing that storage permanently erases them with no way to recover them. This is an accepted risk, not a defect to fix.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start summary -->
**Requirements version:** v1  
**Delivery scope:** lightweight  
**Approved:** 2026-12-11

**Capabilities in scope:** Create plain-text notes, Single flat list of notes, newest activity first, Edit an existing note, Delete a note, Live search filtering across note contents, Notes persist across page reloads and browser restarts, Responsive layout for desktop and mobile browsers, Open the app with no account or login, Notes stored only in this device's browser storage (IndexedDB/localStorage), Plain unformatted text only, with no note titles, Completely free, with no payments or paid plans

**Approved technology stack:**

| Layer | Choice | Rationale |
|---|---|---|
| backend | Flask | — |
| cloud | AWS | The app is a small set of static files plus a thin server, with no heavy processing and a single user, so hosting needs are minimal and AWS covers them comfortably at very low cost. It is the platform's standard target and gives you a reliable, globally reachable place to serve the app to any desktop or mobile browser. |
| database | PostgreSQL | By design your notes live in the browser's own local storage on the user's device, so the product itself does not read or write a central database. PostgreSQL is provisioned here only as the platform's standard backing store for the app's own operational needs; your note content never touches it, which is exactly the 'this device only' privacy you asked for. |
| frontend | React | This is almost entirely a front-end product: every feature you described -- create, edit, delete, list by most-recent, and live search -- runs in the browser against notes kept in the device's own storage. React handles exactly this kind of instant, in-page updating (typing in the search box filters the list as you type) and is the most widely supported choice for a responsive app that must feel the same on a desktop and a phone. Its ubiquity also means this is the cheapest app to maintain or hand to another developer later. |
<!-- sdlc:auto:end summary -->

<!-- sdlc:auto:start epics -->
## EPIC-001: App Access and Platform

Open the notes app instantly with no account, login, or sign-up, from any modern browser on desktop or mobile. The app is a responsive web application and is entirely free with no payments, billing, or paid plans. These stories cover frictionless entry, responsive layout, and the confirmation that nothing is ever charged.

### US-001: Open the app with no account or login

**Priority:** critical

> As a personal notes user, I want to open the app and start using it immediately without creating an account or signing in, so that I can capture notes with zero friction and keep the app fully private to my own device.

| ID | Given | When | Then |
|---|---|---|---|
| AC-001 | I navigate to the app's web address for the first time | the app loads | I am taken straight to my notes with no prompt to register, log in, or provide any credentials |
| AC-002 | I am using the app | I look for account, sign-in, or user-profile controls | none are present, because the app is single-user and requires no account |

### US-002: Use the app on desktop and mobile browsers

**Priority:** high

> As a personal notes user, I want the app to adapt its layout to the screen I am using, so that I can create and read notes comfortably on both my computer and my phone.

| ID | Given | When | Then |
|---|---|---|---|
| AC-003 | I open the app in a desktop browser | the notes interface renders | the note list, note content, and search are laid out usably for a wide screen with no horizontal scrolling or overlapping controls |
| AC-004 | I open the app in a mobile browser | the notes interface renders | the layout reflows to a single-column, touch-friendly view where all controls remain reachable and readable |
| AC-005 | the app is delivered as a responsive web application | I look for a native app to install | none is required, as the assumption is that the product is a responsive web app only with no native mobile or desktop app |

### US-003: Use the app completely free of charge

**Priority:** medium

> As a personal notes user, I want to use every feature without any payment, so that I never have to worry about costs, billing, or upgrading to a paid plan.

| ID | Given | When | Then |
|---|---|---|---|
| AC-006 | I am using any feature of the app | I create, edit, delete, or search notes | I am never asked to pay, enter payment details, or upgrade, because the assumption is that the app is entirely free with no payments, billing, or paid plans |

## EPIC-002: Creating and Editing Notes

The core authoring experience: create new plain-text notes and edit existing ones. Notes are plain, unformatted text only — no titles, rich text, bold, or checklists. Editing a note updates its most-recent-activity timestamp so it rises to the top of the list.

### US-004: Create a plain-text note

**Priority:** critical

> As a personal notes user, I want to create a new note by typing plain text, so that I can quickly capture a thought, task, or piece of information.

| ID | Given | When | Then |
|---|---|---|---|
| AC-007 | I am on the main notes screen | I choose to create a new note and type plain text into it | a new note is created containing exactly the text I entered |
| AC-008 | I have just created a note | the note is saved | it appears at the top of the note list as the most recent activity |
| AC-009 | I am creating a note | I look for formatting controls or a title field | none are offered, because the decision is that each note is plain, unformatted text only with no title, rich text, bold, or checklists |
| AC-010 | I open the create action but enter no text | I leave the note empty | no empty note is persisted to the list |

### US-005: Edit an existing note

**Priority:** critical

> As a personal notes user, I want to open an existing note and change its text, so that I can correct or update information without recreating the note.

| ID | Given | When | Then |
|---|---|---|---|
| AC-011 | I have an existing note in the list | I open it and change its plain-text content | the note is updated to show the new text and the original note is replaced rather than duplicated |
| AC-012 | I have edited a note's content | the edit is saved | the note's most-recent-activity timestamp updates and the note moves to the top of the list, reflecting the assumption that users can edit as well as create notes |
| AC-013 | I open a note to edit it | I look for formatting or title options | only plain-text editing is available, consistent with notes being unformatted text only |

## EPIC-003: Viewing, Listing and Deleting Notes

View all notes in one flat list ordered by most recent activity (created or edited), with no folders, tags, or categories. Users can delete notes they no longer need. This covers the read and organise experience for a single user with a modest volume of notes.

### US-006: View notes in a single flat list, newest activity first

**Priority:** critical

> As a personal notes user, I want to see all my notes in one list ordered by most recent activity, so that the notes I most recently worked on are the easiest to find.

| ID | Given | When | Then |
|---|---|---|---|
| AC-014 | I have several notes | I open the main notes screen | all notes appear in a single flat list ordered with the most recently created or edited note first |
| AC-015 | I am viewing my notes | I look for folders, tags, or categories | none exist, reflecting the assumption of one flat list with no folders, tags, or categories |
| AC-016 | I have no notes yet | I open the app | I see an empty state that makes clear there are no notes and how to create one |
| AC-017 | I have hundreds to low-thousands of notes | the list renders | it displays the notes without error, consistent with the expected small single-user data volume |

### US-007: Delete a note

**Priority:** high

> As a personal notes user, I want to delete a note I no longer need, so that my list stays relevant and uncluttered.

| ID | Given | When | Then |
|---|---|---|---|
| AC-018 | I have a note in the list | I choose to delete it and confirm the deletion | the note is permanently removed from the list and from local storage |
| AC-019 | I have just deleted a note | the list refreshes | the deleted note no longer appears and the remaining notes keep their most-recent-activity order |

## EPIC-004: Searching Notes

Find notes quickly by live-filtering the flat list as the user types, matching text within note contents. Search operates entirely on locally stored notes.

### US-008: Live-filter notes by their contents

**Priority:** high

> As a personal notes user, I want the note list to filter as I type a search term, so that I can find a note by recalling words it contains.

| ID | Given | When | Then |
|---|---|---|---|
| AC-020 | I have multiple notes | I type text into the search field | the list live-filters to show only notes whose content matches the typed text, updating as I type, per the assumption that search filters by matching text within note contents |
| AC-021 | I have an active search term | I clear the search field | the full flat list returns, ordered by most recent activity |
| AC-022 | my search term matches no notes | the filter is applied | I see a clear 'no matching notes' state rather than an error or stale results |

## EPIC-005: Local Storage and Persistence

Notes are stored only in this device's browser storage (IndexedDB/localStorage) and survive page reloads and browser restarts on the same device and browser. There is no server-side storage of note content, no cloud sync, and no cross-device access. Clearing browser data erases the notes. These stories make the data residency outcomes and their limits explicit.

### US-009: Persist notes across reloads and browser restarts

**Priority:** critical

> As a personal notes user, I want my notes to still be there after I reload the page or restart my browser, so that I can rely on the app to keep my notes without a server.

| ID | Given | When | Then |
|---|---|---|---|
| AC-023 | I have created notes | I reload the page | all my notes are still present with the same content and most-recent-activity order |
| AC-024 | I have created notes | I fully close and reopen my browser on the same device and browser | all my notes are restored from the browser's local storage, per the assumption that notes persist in IndexedDB/localStorage |

### US-010: Keep all note content only on this device

**Priority:** high

> As a privacy-conscious personal notes user, I want my note content to be stored only in my own browser and never sent to a server, so that my notes stay private to this device.

| ID | Given | When | Then |
|---|---|---|---|
| AC-025 | I create, edit, or delete notes | the app saves changes | note content is written only to this device's browser storage and is not stored on any server, consistent with the 'this device only' fact |
| AC-026 | I use the app on another device or browser | I open it there | my notes are not available there, reflecting that cross-device sync and cloud backup are out of scope |

### US-011: Understand that clearing browser data erases notes

**Priority:** medium

> As a personal notes user, I want to be aware that my notes live only in browser storage and can be lost if I clear it, so that I understand the limits of local-only storage and am not surprised by data loss.

| ID | Given | When | Then |
|---|---|---|---|
| AC-027 | the app stores notes only in the browser's local storage | I view relevant information or help within the app about where my notes are kept | it makes clear that notes are stored on this device only and that clearing browser data would erase them, per the stated open assumption |
| AC-028 | the browser's local storage for the app has been cleared | I reopen the app | the app opens to an empty note list without error, as there is no server-side copy to restore |
<!-- sdlc:auto:end epics -->
