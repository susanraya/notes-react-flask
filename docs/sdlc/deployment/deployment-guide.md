# Deployment Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start how-it-deploys -->
Pushes to `main` run `.github/workflows/deploy.yml`, which builds the API image (if there is a backend) and deploys the SPA to AWS Amplify. Commits touching only `docs/sdlc/**` don't deploy. Deployments can also be started from the platform's Deployment tab.
<!-- sdlc:auto:end how-it-deploys -->

<!-- sdlc:auto:start environments -->
| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| SPA Static Hosting | AWS S3 + CloudFront | Static files (React 19 build) | CDN edge caching, serverless | dev |
| App Server | AWS Elastic Beanstalk (single instance) | Flask 3.0 on Python 3.12 (gunicorn) | Single small instance; single user | dev |
| Operational Database | AWS RDS for PostgreSQL 16 | PostgreSQL 16 | Single small instance (db.t-class) | dev |
<!-- sdlc:auto:end environments -->

<!-- sdlc:auto:start live -->
**Frontend URL:** https://p2aa80c9cf8ed.dshared.amplifyapp.local

**Backend URL:** https://2aa80c9cf8ed.local.awsapprunner.local

**Database:** PostgreSQL · aisdlc_2aa80c9cf8ed

**Version:** 7479260364c2

**Commit:** `7479260`

**Finished:** 2026-12-11
<!-- sdlc:auto:end live -->

<!-- sdlc:auto:start topology -->
```mermaid
graph LR
  n_SPA_Static_Hosting["SPA Static Hosting<br/>AWS S3 + CloudFront"]
  n_App_Server["App Server<br/>AWS Elastic Beanstalk (single instance)"]
  n_Operational_Database["Operational Database<br/>AWS RDS for PostgreSQL 16"]
  n_SPA_Static_Hosting -->|"HTTPS"| n_App_Server
  n_App_Server -->|"TCP/TLS (5432)"| n_Operational_Database
```
<!-- sdlc:auto:end topology -->
