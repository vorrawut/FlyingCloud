.PHONY: help docker-up docker-down docker-build backend-dev backend-seed frontend-dev install-all clean validate-env test

help:
	@echo "Flying Cloud - Make Commands"
	@echo ""
	@echo "Development:"
	@echo "  make install-all      - Install all dependencies (backend + frontend)"
	@echo "  make backend-dev      - Run backend in development mode"
	@echo "  make backend-seed     - Seed initial shipping rate data"
	@echo "  make frontend-dev     - Run frontend in development mode"
	@echo ""
	@echo "Docker:"
	@echo "  make docker-up        - Start all services with Docker Compose"
	@echo "  make docker-down      - Stop all services"
	@echo "  make docker-build     - Build Docker images"
	@echo "  make docker-prod      - Start production services"
	@echo ""
	@echo "Testing & Validation:"
	@echo "  make validate-env     - Validate environment variables"
	@echo "  make test             - Run all tests"
	@echo "  make test-backend     - Run backend tests"
	@echo "  make test-frontend    - Run frontend tests"
	@echo ""
	@echo "Utilities:"
	@echo "  make clean            - Clean build artifacts"

install-all:
	@echo "📦 Installing backend dependencies..."
	cd backend && ./gradlew build --no-daemon
	@echo "📦 Installing frontend dependencies..."
	cd frontend && npm install
	@echo "✅ All dependencies installed!"

backend-dev:
	@echo "🚀 Starting backend..."
	cd backend && ./gradlew run

backend-seed:
	@echo "🌱 Seeding shipping rate data..."
	cd backend && ./gradlew seed

frontend-dev:
	@echo "🚀 Starting frontend..."
	cd frontend && npm run dev

docker-up:
	@echo "🐳 Starting all services with Docker Compose..."
	docker-compose up -d
	@echo "✅ Services started!"
	@echo "   Backend: http://localhost:3002"
	@echo "   Frontend: http://localhost:3003"
	@echo "   MongoDB: localhost:27017"

docker-down:
	@echo "🛑 Stopping all services..."
	docker-compose down

docker-build:
	@echo "🔨 Building Docker images..."
	docker-compose build

docker-prod:
	@echo "🐳 Starting production services..."
	docker-compose -f docker-compose.prod.yml up -d
	@echo "✅ Production services started!"

validate-env:
	@echo "🔍 Validating environment variables..."
	@./scripts/validate-env.sh

test:
	@echo "🧪 Running all tests..."
	@make test-backend
	@make test-frontend

test-backend:
	@echo "🧪 Running backend tests..."
	cd backend && ./gradlew test

test-frontend:
	@echo "🧪 Running frontend tests..."
	cd frontend && npm run type-check && npm run lint

clean:
	@echo "🧹 Cleaning build artifacts..."
	cd backend && ./gradlew clean
	cd frontend && rm -rf .next node_modules
	@echo "✅ Clean complete!"
