<!-- sdlc:auto:start adr -->
# ADR-0004: Use AWS for Cloud

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Cloud technology does the project use? Decided in architecture v1.

## Considered Options

- AWS
- Azure
- GCP

## Decision Outcome

Chosen option: AWS, because AWS serves the static SPA via S3/CloudFront and the thin Flask server via Elastic Beanstalk at very low cost, giving a reliable, globally reachable home for a desktop/mobile browser app.

## Consequences

Even a minimal always-on server plus RDS carries a small baseline cost; acceptable given AWS is the platform standard and the footprint is tiny.
<!-- sdlc:auto:end adr -->