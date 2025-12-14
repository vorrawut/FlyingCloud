# Contributing to Flying Cloud

Thank you for your interest in contributing to Flying Cloud! 🎉

## What We're Building

Flying Cloud is a **free shipping rate comparison and planning platform**. We help users compare rates from multiple carriers so they can make informed decisions about shipping.

**Important:** We are NOT a delivery company - we're a comparison tool that helps users find the best shipping option.

## Development Setup

See [QUICK_START.md](./QUICK_START.md) for detailed setup instructions.

### Quick Start

```bash
# Using Docker (Recommended)
make docker-up
docker exec -it flying-cloud-backend ./gradlew seed

# Or local development
cd backend && ./gradlew run
cd frontend && npm install && npm run dev
```

## Project Structure

```
flying-cloud/
├── backend/          # Kotlin + Ktor backend
├── frontend/         # Next.js frontend
├── docs/             # Documentation
└── deployment/       # Deployment configs
```

## Code Style

### Backend (Kotlin)
- Follow Kotlin coding conventions
- Use meaningful variable names
- Add comments for complex logic
- Keep functions focused and small

### Frontend (TypeScript/React)
- Use TypeScript for type safety
- Follow React best practices
- Use Tailwind CSS for styling
- Keep components focused and reusable

## Making Changes

1. **Create a branch** from `main`
2. **Make your changes** following the code style
3. **Test your changes** locally
4. **Update documentation** if needed
5. **Submit a pull request** with a clear description

## Testing

### Backend
```bash
cd backend
./gradlew test
```

### Frontend
```bash
cd frontend
npm run type-check
npm run lint
```

## Documentation

- Update relevant documentation when adding features
- Add comments for complex logic
- Update API documentation if endpoints change
- Keep README files up to date

## Commit Messages

Use clear, descriptive commit messages:
- `feat: Add new destination support`
- `fix: Fix rate calculation bug`
- `docs: Update API documentation`
- `style: Format code`

## Questions?

- Check the [README.md](./README.md)
- Review [QUICK_START.md](./QUICK_START.md)
- Check [API.md](./docs/API.md) for API details

---

**Thank you for contributing to Flying Cloud!** ☁️✈️
