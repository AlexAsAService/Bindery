# Bindery
A simple service to generate PDFs

## Summary
A lightweight, production-ready PDF rendering service that converts HTML, URLs, Markdown, and common document formats into high-quality PDFs through a clean HTTP API. Designed to eliminate the fragility and operational overhead of managing headless browsers and document conversion tools, this service provides a stable, secure, and containerized interface for reliable document generation.

## Purpose
Many systems need to generate PDFs (invoices, reports, menus, contracts, tickets), but implementations are often brittle, relying on ad-hoc scripts, unmanaged browser instances, or inconsistent environments. This product standardizes and hardens that workflow into a reusable service that behaves predictably under load and in production environments.

## Core Capabilities
- Render HTML strings into PDFs
- Convert remote URLs into PDFs
- Transform Markdown into styled PDFs
- Support common office formats (via underlying conversion engine)
- Apply consistent rendering defaults (page size, margins, headers/footers)
- Allow optional customization per request

## API Surface
- `POST /render/html` - Accept raw HTML and return PDF
- `POST /render/url` - Fetch and render a remote page
- `POST /render/markdown` - Convert Markdown to PDF
- `GET /healthz` - Liveness check
- `GET /readyz` - Readiness check (validates rendering pipeline)

## Design Principles
- **Deterministic Output** - Same input produces consistent PDFs
- **Stateless Operation** - No persistent storage required
- **Secure by Default** - Input validation, request limits, and sandboxed execution
- **Operationally Transparent** - Clear logs, metrics-ready, debuggable behavior
- **Container-Native** - Built to run cleanly in Docker, Compose, or orchestrated environments

## System Architecture
- API layer handles validation, normalization, and request lifecycle
- Rendering engine (Chromium/LibreOffice-based) performs document generation
- Reverse proxy enforces request size limits, timeouts, and rate limiting
- Temporary files handled via ephemeral storage (tmpfs or container-scoped directories)

## Operational Features
- Request size limits to prevent abuse
- Execution timeouts to avoid hanging renders
- Memory and CPU constraints for predictable performance
- Health checks that validate real rendering capability (not just process uptime)
- Structured logging with request identifiers
- Optional font packs for consistent cross-environment rendering

## Target Use Cases
- SaaS applications generating invoices or reports
- Internal tools producing PDFs from web views
- Static site pipelines exporting documents
- Small businesses needing reliable document generation without managing browser tooling

## Deployment Model
- Single container or multi-container (API + renderer) deployment
- Docker Compose for local and small-scale production use
- Easily placed behind existing reverse proxies or ingress controllers
- No external dependencies required beyond container runtime

## Non-Goals
- Not a full document editor or template builder
- Not a long-running job queue system (can be extended externally)
- Not responsible for document storage or delivery beyond response

## Value Proposition
This service transforms a historically fragile and inconsistent problem into a predictable, portable, and production-grade component. It abstracts away the complexity of rendering engines and provides a clean, reliable interface that developers and systems can depend on.
