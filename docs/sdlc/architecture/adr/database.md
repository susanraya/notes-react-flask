<!-- sdlc:auto:start adr -->
# ADR-0003: Use PostgreSQL 16 for Database

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Database technology does the project use? Decided in architecture v1.

## Considered Options

- PostgreSQL 16
- SQLite
- MySQL

## Decision Outcome

Chosen option: PostgreSQL 16, because PostgreSQL 16 is provisioned as the platform's standard operational backing store. Note content never touches it, which is exactly the 'this device only' privacy the product owner asked for (NFR-001).

## Consequences

The database is effectively unused for business data in this MVP; it is present for platform consistency and future operational needs rather than for notes.
<!-- sdlc:auto:end adr -->