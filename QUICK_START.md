# Flying Cloud - Quick Start Guide

Get Flying Cloud up and running in minutes!

## Prerequisites

- **JDK 17+** (for Kotlin backend)
- **Node.js 20+** (for Next.js frontend)
- **MongoDB** (local or Atlas)
- **Docker** (optional, for containerized setup)

## Option 1: Docker Setup (Recommended)

The easiest way to get started:

```bash
# Start all services
make docker-up

# Or manually
docker-compose up -d
```

This will start:
- MongoDB on port 27017
- Backend on port 3002
- Frontend on port 3003

**Seed initial data:**
```bash
# Connect to backend container and run seed script
docker exec -it flying-cloud-backend ./gradlew seed
```

**Access the application:**
- Frontend: http://localhost:3003
- Backend API: http://localhost:3002
- Health Check: http://localhost:3002/health

## Option 2: Local Development Setup

### Step 1: Start MongoDB

**Using Docker:**
```bash
docker run -d \
  --name flying-cloud-mongodb \
  -p 27017:27017 \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=admin123 \
  mongo:7.0
```

**Or use MongoDB Atlas:**
- Create a free cluster at https://www.mongodb.com/cloud/atlas
- Get your connection string

### Step 2: Backend Setup

```bash
cd backend

# Create .env file
cat > .env << EOF
MONGODB_URI=mongodb://admin:admin123@localhost:27017/flying_cloud?authSource=admin
PORT=3002
NODE_ENV=development
FRONTEND_URL=http://localhost:3003
EOF

# Run backend
./gradlew run
```

**Seed initial data:**
```bash
./gradlew seed
```

Backend will be available at: http://localhost:3002

### Step 3: Frontend Setup

```bash
cd frontend

# Create .env.local file
cat > .env.local << EOF
NEXT_PUBLIC_API_URL=http://localhost:3002
NODE_ENV=development
EOF

# Install dependencies and run
npm install
npm run dev
```

Frontend will be available at: http://localhost:3003

## Verify Installation

1. **Check Backend Health:**
   ```bash
   curl http://localhost:3002/health
   ```
   Should return: `{"status":"ok","service":"flying-cloud-backend"}`

2. **Check Available Destinations:**
   ```bash
   curl http://localhost:3002/api/shipping/destinations
   ```

3. **Test Rate Search:**
   ```bash
   curl "http://localhost:3002/api/shipping/rates?origin=Bangkok&destination=Singapore&weight=2.5"
   ```

4. **Open Frontend:**
   - Navigate to http://localhost:3003
   - Try searching for rates from Bangkok to Singapore

## Troubleshooting

### Backend won't start

**Check MongoDB connection:**
```bash
# Test MongoDB connection
mongosh "mongodb://admin:admin123@localhost:27017/flying_cloud?authSource=admin"
```

**Check if port 3002 is available:**
```bash
lsof -i :3002
```

### Frontend can't connect to backend

**Check API URL:**
- Ensure `NEXT_PUBLIC_API_URL` in `.env.local` matches backend URL
- Check browser console for CORS errors
- Verify backend is running on port 3002

### No shipping rates returned

**Seed the database:**
```bash
cd backend
./gradlew seed
```

**Check MongoDB:**
```bash
mongosh "mongodb://admin:admin123@localhost:27017/flying_cloud?authSource=admin"
use flying_cloud
db.shipping_rates.countDocuments()
```

## Development Commands

```bash
# Install all dependencies
make install-all

# Run backend in dev mode
make backend-dev

# Run frontend in dev mode
make frontend-dev

# Seed database
make backend-seed

# Clean build artifacts
make clean
```

## Next Steps

1. ✅ Verify all services are running
2. ✅ Test the search functionality
3. ✅ Review the API documentation
4. 🚀 Start building features!

## Support

For issues or questions:
- Check the [README.md](./README.md)
- Review [Project Plan](./docs/development/SMART_THAI_EXPORT_PLAN.md)
- Check backend logs: `docker logs flying-cloud-backend`
- Check frontend logs: `docker logs flying-cloud-frontend`

---

**Happy Shipping! ☁️✈️**
