<!-- sdlc:auto:start adr -->
# ADR-0001: Use React 19 for Frontend

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Frontend technology does the project use? Decided in architecture v1.

## Considered Options

- React 19
- Vue 3
- Svelte

## Decision Outcome

Chosen option: React 19, because React 19 drives the entire product -- in-page create/edit/delete, newest-first listing and keystroke-live search filtering -- as a responsive SPA built with Vite, reading its API base URL from VITE_API_BASE_URL. It is the most widely supported choice, keeping the app cheap to maintain and hand over.

## Consequences

A small amount of client state management is needed for list ordering and search; mitigated by keeping all data in a single IndexedDB-backed repository and React component state.
<!-- sdlc:auto:end adr -->