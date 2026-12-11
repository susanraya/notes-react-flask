<!-- sdlc:auto:start adr -->
# ADR-0002: Use Flask 3.0 for Backend

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Backend technology does the project use? Decided in architecture v1.

## Considered Options

- Flask 3.0
- Node/Express
- Django

## Decision Outcome

Chosen option: Flask 3.0, because Flask 3.0 is a thin server that serves the built static SPA and a health endpoint only; it never handles note content, which keeps the server surface and cost minimal.

## Consequences

The backend is intentionally near-empty; most logic lives in the browser. This is deliberate for a single-user, local-only product.
<!-- sdlc:auto:end adr -->