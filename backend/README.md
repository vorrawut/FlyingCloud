# Flying Cloud Backend (Kotlin)

Kotlin backend service for Flying Cloud shipping rate comparison platform.

## Tech Stack

- **Kotlin** 1.9.22
- **Ktor** 2.3.7 - Lightweight web framework
- **MongoDB Driver** 4.11.1 - Database
- **Kotlinx Serialization** - JSON serialization
- **Logback** - Logging

## Setup

### Prerequisites
- JDK 17+
- MongoDB (local or Atlas)

### Environment Variables

Create a `.env` file:

```bash
MONGODB_URI=mongodb://admin:admin123@localhost:27017/flying_cloud?authSource=admin
PORT=3002
NODE_ENV=development
FRONTEND_URL=http://localhost:3003
```

### Run

```bash
# Using Gradle
./gradlew run

# Or build and run
./gradlew build
java -jar build/libs/flying-cloud-backend-1.0.0.jar
```

## API Endpoints

### Health Check
- `GET /health` - Service health status

### Shipping Routes
- `GET /api/shipping/rates?origin={origin}&destination={destination}&weight={weight}` - Search shipping rates
- `GET /api/shipping/destinations` - Get available destinations
- `GET /api/shipping/origins` - Get available origin cities

## Project Structure

```
src/main/kotlin/com/flyingcloud/
├── Application.kt              # Main application entry point
├── config/
│   └── database/
│       ├── Database.kt        # MongoDB connection
│       └── Indexes.kt          # Database index creation
├── modules/
│   ├── core/
│   │   └── CoreModule.kt       # Core module registration
│   └── shipping/
│       ├── ShippingModule.kt   # Shipping module registration
│       ├── models/
│       │   └── ShippingRate.kt # Data models
│       └── routes/
│           └── ShippingRoutes.kt # API routes
└── scripts/
    ├── SeedShippingRates.kt    # Seed shipping rates data
    └── CreateIndexes.kt        # Create database indexes
```

## Development

### Build

```bash
./gradlew build
```

### Run Tests

```bash
./gradlew test
```

### Type Check

```bash
./gradlew compileKotlin
```

### Database Setup

```bash
# Seed shipping rates data (includes index creation)
./gradlew seed

# Create indexes only
./gradlew createIndexes
```

## Architecture

- **Modular Architecture**: Each feature is a self-contained module
- **Ktor Routing**: RESTful API routes
- **MongoDB**: Document database for shipping rates
- **Kotlinx Serialization**: Type-safe JSON handling
