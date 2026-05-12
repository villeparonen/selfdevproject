# Architecture Learning Log

## 2026-05-10 — Monorepo and Shared Package

### What we built
Created a monorepo structure with shared TypeScript package.

### Architecture principle
Shared contracts between frontend and backend.

### Why it matters
Prevents API shape drift between systems.

### Alternatives
Separate repos, duplicated types, generated API clients.

### AWS / cloud relevance
Supports clean CI/CD and scalable full-stack development.

### Key lesson
Shared types create a single source of truth for application contracts.