# Production Deployment Guide

## 🚀 Quick Start

### Frontend: GitHub Pages (FREE)

1. **Set GitHub Secrets**:
   - Go to: Settings > Secrets and variables > Actions
   - Add: `NEXT_PUBLIC_API_URL` = your backend URL

2. **Enable GitHub Pages**:
   - Go to: Settings > Pages
   - Source: GitHub Actions
   - Branch: main

3. **Deploy**:
   ```bash
   git push origin main
   ```
   GitHub Actions will automatically deploy!

### Backend: Choose Your Platform

**Option 1: Cloud Run (GCP)** - Pay per request
```bash
gcloud run deploy flying-cloud-backend \
  --source . \
  --platform managed \
  --region asia-southeast1 \
  --set-env-vars MONGODB_URI=...,FRONTEND_URL=...
```

**Option 2: Railway/Render** - Fixed pricing
- Connect GitHub repository
- Set environment variables
- Deploy automatically

**Option 3: VPS** - Full control
```bash
docker-compose -f docker-compose.prod.yml up -d --build
```

## 📋 Production Checklist

### Backend ✅
- [x] CORS configured for production
- [x] Security headers enabled
- [x] Rate limiting (100 req/min)
- [x] Database indexes created
- [x] Health check endpoint
- [x] Production logging
- [x] Graceful shutdown
- [x] Environment variables configured

### Frontend ✅
- [x] Static export configured
- [x] GitHub Actions workflow
- [x] Environment variables
- [x] Base path support
- [x] Image optimization

## 🔧 Environment Variables

### Backend
```bash
MONGODB_URI=mongodb://user:pass@host:27017/flying_cloud
PORT=3002
NODE_ENV=production
FRONTEND_URL=https://your-username.github.io/flying-cloud
RATE_LIMIT_MAX=100
RATE_LIMIT_WINDOW_MS=60000
```

### Frontend (GitHub Secrets)
```bash
NEXT_PUBLIC_API_URL=https://your-backend-url.com
NEXT_PUBLIC_STATIC_EXPORT=true
NEXT_PUBLIC_BASE_PATH=/flying-cloud  # If using subdirectory
```

## 💰 Cost Optimization

### Frontend: GitHub Pages
- **Cost**: $0/month
- **Features**: HTTPS, CDN, Custom domain
- **Limits**: 1GB storage, 100GB bandwidth/month

### Backend Options
1. **Cloud Run**: ~$0.40 per million requests (after free tier)
2. **Railway/Render**: ~$5-20/month
3. **VPS**: ~$5-20/month
4. **MongoDB Atlas**: Free tier (512MB) or ~$9/month

## 📚 Documentation

- [Production Ready Checklist](./PRODUCTION_READY.md)
- [GitHub Pages Deployment](./DEPLOYMENT_GITHUB_PAGES.md)
- [Compliance Report](./COMPLIANCE_REPORT.md)

## 🆘 Support

For deployment issues:
1. Check GitHub Actions logs
2. Verify environment variables
3. Test health check: `curl https://your-backend-url.com/health`
4. Review [PRODUCTION_READY.md](./PRODUCTION_READY.md)

