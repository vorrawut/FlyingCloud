# Cursor Rules

This directory contains development guidelines and best practices for the Financial Hub project.

## Rules Overview

### Core Rules

- **`project-structure.mdc`** - Complete project structure and directory organization
- **`modular-architecture.mdc`** - Modular architecture pattern for all services
- **`gcp.mdc`** - GCP deployment rules and best practices
- **`mongo.mdc`** - MongoDB best practices and standards
- **`nodejs.mdc`** - Backend Node.js/Express API organization
- **`next.mdc`** - Frontend Next.js component organization
- **`python.mdc`** - Python scripts and extraction service structure

## Quick Reference

### Project Structure
- **Deployment**: `deployment/` - All deployment files (k8s, manifests, scripts)
- **Documentation**: `docs/` - Organized by topic
- **Data**: `data/` - Source PDF receipts
- **Assets**: `assets/` - Static assets (company, legacy, generated)
- **Uploads**: `uploads/` - Runtime uploads (gitignored, KEEP)
- **Ongoing**: `ongoing/` - Work in progress (requirement_V3.md, todo_list.md, KEEP)

### Module Architecture
All services (backend, frontend, extraction-service) use modular architecture:
- **Core module**: Always enabled, provides shared utilities
- **Feature modules**: Self-contained, can be enabled/disabled
- **Module registry**: Central registration and dependency injection

### Import Patterns
- ✅ Import from `@/modules/core` for shared components/utilities
- ✅ Import from module paths for cross-module imports
- ❌ Don't import from old paths (`@/components`, `@/lib`, etc.)

### Path References
- ✅ Use `deployment/k8s/base` (not `k8s/base`)
- ✅ Use `deployment/scripts/setup/` (not `scripts/`)
- ✅ Use `deployment/manifests/` (not `manifests/`)
- ✅ Use `docs/development/` (not `docs/` for development docs)
- ✅ Use `assets/legacy/` (not `assets/` for legacy files)

## Service-Specific Rules

### Backend (`nodejs.mdc`)
- Modular architecture with `modules/` directory
- All routes, models, utils organized by module
- Multi-company support with `companyId` field
- JWT authentication and role-based access control

### Frontend (`next.mdc`)
- Modular architecture with `modules/` directory
- Thin re-exports in `app/` directory
- Typography components from `@/modules/core`
- Dark/light mode support

### Extraction Service (`python.mdc`)
- Modular architecture with `modules/` directory
- FastAPI with service injection
- Direct MongoDB integration
- AI-powered extraction with OCR fallback

## Best Practices

1. **Always follow modular architecture** - Keep code in appropriate modules
2. **Use proper import paths** - Import from module exports, not internals
3. **Respect module boundaries** - Don't import from other modules' internals
4. **Use environment variables** - Never hardcode paths or credentials
5. **Follow naming conventions** - See service-specific rules
6. **Update documentation** - Keep README files and cursor rules up to date

