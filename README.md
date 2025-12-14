# Flying Cloud 🌤️

**Flying Cloud** is a **free shipping rate comparison and planning platform**. We help you find the best shipping options by comparing rates from multiple carriers - so you can send goods, gifts, or packages to friends, customers, or anyone worldwide.

**We are NOT a delivery company** - we're your free comparison tool to plan ahead, check prices, and compare all available shipping options.

## 🎯 Vision

**Flying Cloud** helps everyone plan their shipments by comparing rates from all carriers. We gather shipping information in one place so you can make informed decisions - whether you're sending gifts to friends, shipping products to customers, or sending anything internationally.

**We're a comparison platform, not a delivery company** - we help you find the best option, then you book directly with your chosen carrier.

## 🚀 Quick Start

### Prerequisites
- **JDK 17+** (for Kotlin backend)
- **Node.js 20+** (for Next.js frontend)
- **MongoDB** (local or Atlas)
- **Docker** (optional, for containerized setup)

### Option 1: Docker Setup (Recommended)

```bash
# Start all services
make docker-up

# Seed initial data
docker exec -it flying-cloud-backend ./gradlew seed
```

Access:
- Frontend: http://localhost:3003
- Backend API: http://localhost:3002

### Option 2: Local Development

**Backend:**
```bash
cd backend
./gradlew run
# Seed data: ./gradlew seed
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

See [QUICK_START.md](./QUICK_START.md) for detailed setup instructions.

## 📋 Phase 1 MVP Features

- ✅ **Free Rate Comparison** - Compare shipping rates from all major carriers
- ✅ **Planning Tool** - Check prices and delivery times before you ship
- ✅ **Information Aggregation** - All shipping options in one place
- ✅ **Destination Support** - SG, Malaysia, China, Japan, Taiwan, Hong Kong, Indonesia
- ✅ **Multiple Carriers** - DHL, Thai Post EMS, FedEx, UPS, and regional carriers
- ✅ **Free Public Access** - No registration required, completely free

## 🏗️ Architecture

- **Backend**: Kotlin + Ktor (Port 3002)
- **Frontend**: Next.js 16 + TypeScript (Port 3003)
- **Database**: MongoDB
- **Architecture**: Modular plug-in system

## 📚 Documentation

- [Quick Start Guide](./QUICK_START.md) - Get started in minutes
- [Project Plan](./docs/development/SMART_THAI_EXPORT_PLAN.md) - Full project roadmap
- [API Documentation](./docs/API.md) - Complete API reference
- [Deployment Guide](./docs/DEPLOYMENT.md) - Production deployment instructions
- [Testing Guide](./docs/TESTING.md) - Testing strategies and procedures
- [Performance Guide](./docs/PERFORMANCE.md) - Performance optimization
- [Value Proposition](./VALUE_PROPOSITION.md) - What we do and don't do
- [Brand Guidelines](./FLYING_CLOUD_BRAND.md) - Brand identity and messaging
- [Contributing](./CONTRIBUTING.md) - How to contribute
- [Changelog](./CHANGELOG.md) - Version history

## 🗺️ Roadmap

### Phase 1 (Current) - Free Comparison Platform
- Free shipping rate comparison
- Multi-carrier rate search
- Planning tool (check prices and delivery times)
- Information aggregation (all options in one place)
- Mobile-first design

### Phase 2 (3-6 months) - Compliance Tools
- AI HTS Code Generator
- Commercial Invoice Generator
- Subscription Tier 1 (99 THB/month)

### Phase 3 (6-12 months) - Automation
- Carrier API integration
- Subscription Tier 2 (499 THB/month)
- API access for integrations

### Phase 4 (12-18 months) - FinTech
- FX integration
- Payment facilitator license
- Supply chain financing

## 📝 License

Private - All rights reserved

## 🤝 Contributing

This is a private MVP project. Contact the maintainer for contribution guidelines.

---

**Flying Cloud** - Compare rates. Plan ahead. Send anywhere. ✈️☁️

**Free comparison tool** - We help you find the best shipping option, then you book with your chosen carrier.
