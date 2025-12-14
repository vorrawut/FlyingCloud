# Flying Cloud - Deployment Guide

This guide covers deploying Flying Cloud to production environments.

## Prerequisites

- Docker and Docker Compose installed
- MongoDB instance (local, Atlas, or managed)
- Domain name (optional)
- SSL certificate (for HTTPS)

## Environment Variables

### Backend (.env)

```bash
MONGODB_URI=mongodb://user:password@host:27017/flying_cloud?authSource=admin
PORT=3002
NODE_ENV=production
FRONTEND_URL=https://your-frontend-domain.com
```

### Frontend (.env.local)

```bash
NEXT_PUBLIC_API_URL=https://your-backend-domain.com
NEXT_PUBLIC_SITE_URL=https://your-frontend-domain.com
NODE_ENV=production
```

## Deployment Options

### Option 1: Docker Compose (Recommended for VPS)

1. **Clone repository**
   ```bash
   git clone <repository-url>
   cd flying-cloud
   ```

2. **Set environment variables**
   ```bash
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env.local
   # Edit both files with production values
   ```

3. **Build and start**
   ```bash
   docker-compose -f docker-compose.prod.yml up -d --build
   ```

4. **Seed initial data**
   ```bash
   docker exec -it flying-cloud-backend ./gradlew seed
   ```

### Option 2: Cloud Run (GCP)

#### Backend Deployment

1. **Build container**
   ```bash
   cd backend
   gcloud builds submit --tag gcr.io/PROJECT_ID/flying-cloud-backend
   ```

2. **Deploy to Cloud Run**
   ```bash
   gcloud run deploy flying-cloud-backend \
     --image gcr.io/PROJECT_ID/flying-cloud-backend \
     --platform managed \
     --region asia-southeast1 \
     --allow-unauthenticated \
     --set-env-vars MONGODB_URI=...,PORT=3002
   ```

#### Frontend Deployment

1. **Build container**
   ```bash
   cd frontend
   gcloud builds submit --tag gcr.io/PROJECT_ID/flying-cloud-frontend
   ```

2. **Deploy to Cloud Run**
   ```bash
   gcloud run deploy flying-cloud-frontend \
     --image gcr.io/PROJECT_ID/flying-cloud-frontend \
     --platform managed \
     --region asia-southeast1 \
     --allow-unauthenticated \
     --set-env-vars NEXT_PUBLIC_API_URL=...
   ```

### Option 3: Vercel (Frontend) + Railway/Render (Backend)

#### Frontend on Vercel

1. **Connect repository to Vercel**
2. **Set environment variables** in Vercel dashboard
3. **Deploy** automatically on push

#### Backend on Railway/Render

1. **Connect repository**
2. **Set environment variables**
3. **Deploy** automatically

## MongoDB Setup

### MongoDB Atlas (Recommended)

1. **Create cluster** at https://www.mongodb.com/cloud/atlas
2. **Create database user**
3. **Whitelist IP addresses** (or 0.0.0.0/0 for Cloud Run)
4. **Get connection string**
5. **Update MONGODB_URI** in backend environment

### Self-Hosted MongoDB

1. **Install MongoDB** on server
2. **Create database and user**
3. **Configure firewall** to allow connections
4. **Update MONGODB_URI** in backend environment

## Post-Deployment

### 1. Seed Initial Data

```bash
# Via Docker
docker exec -it flying-cloud-backend ./gradlew seed

# Via direct connection
cd backend
./gradlew seed
```

### 2. Verify Health

```bash
# Backend health check
curl https://your-backend-domain.com/health

# Frontend
curl https://your-frontend-domain.com
```

### 3. Test API

```bash
# Test rate search
curl "https://your-backend-domain.com/api/shipping/rates?origin=Bangkok&destination=Singapore&weight=2.5"
```

## Monitoring

### Health Checks

- Backend: `GET /health`
- Frontend: Root page should load

### Logs

```bash
# Docker logs
docker logs flying-cloud-backend
docker logs flying-cloud-frontend

# Cloud Run logs
gcloud logging read "resource.type=cloud_run_revision"
```

## Scaling

### Backend

- **Horizontal scaling**: Deploy multiple instances behind load balancer
- **Database**: Use MongoDB replica set for high availability
- **Caching**: Consider Redis for rate caching

### Frontend

- **CDN**: Use Vercel Edge Network or Cloudflare
- **Static generation**: Pre-render static pages where possible

## Security Checklist

- [ ] Environment variables set securely (not in code)
- [ ] MongoDB credentials are secure
- [ ] HTTPS enabled (SSL certificate configured)
- [ ] CORS configured correctly
- [ ] Rate limiting enabled (if needed)
- [ ] Database backups configured
- [ ] Monitoring and alerts set up

## Backup Strategy

### MongoDB Backups

```bash
# Manual backup
mongodump --uri="mongodb://..." --out=/backup/$(date +%Y%m%d)

# Automated backups (cron)
0 2 * * * mongodump --uri="..." --out=/backup/$(date +\%Y\%m\%d)
```

### MongoDB Atlas

- Enable automated backups in Atlas dashboard
- Configure backup retention policy

## Troubleshooting

### Backend won't start

1. Check MongoDB connection
2. Verify environment variables
3. Check logs: `docker logs flying-cloud-backend`

### Frontend can't connect to backend

1. Verify `NEXT_PUBLIC_API_URL` is correct
2. Check CORS settings in backend
3. Verify backend is accessible

### Rates not showing

1. Check if data is seeded: `db.shipping_rates.countDocuments()`
2. Verify API endpoint is working
3. Check browser console for errors

## Rollback

### Docker Compose

```bash
docker-compose down
docker-compose up -d --scale backend=1
```

### Cloud Run

```bash
gcloud run services update-traffic SERVICE_NAME --to-revisions REVISION=100
```

## Maintenance

### Update Rates

```bash
# Re-seed data (will clear existing)
docker exec -it flying-cloud-backend ./gradlew seed
```

### Update Application

```bash
# Pull latest code
git pull

# Rebuild and restart
docker-compose up -d --build
```

---

**For production support, refer to your hosting provider's documentation.**
