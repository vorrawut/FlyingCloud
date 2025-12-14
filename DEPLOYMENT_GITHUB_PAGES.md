# GitHub Pages Deployment Guide

## Overview

This guide explains how to deploy the Flying Cloud frontend to GitHub Pages for **FREE** hosting, reducing infrastructure costs.

## Why GitHub Pages?

- ✅ **FREE** - No hosting costs
- ✅ **HTTPS** - Automatic SSL certificates
- ✅ **CDN** - Global content delivery network
- ✅ **Custom Domain** - Support for custom domains
- ✅ **Automatic Deployment** - GitHub Actions handles everything

## Prerequisites

1. GitHub repository
2. Backend API deployed (Cloud Run, VPS, Railway, etc.)
3. GitHub Actions enabled

## Setup Steps

### 1. Configure Frontend for Static Export

The frontend is already configured for static export. Verify `next.config.js`:

```javascript
output: process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true' ? 'export' : 'standalone',
```

### 2. Set GitHub Secrets

Go to your repository: **Settings > Secrets and variables > Actions**

Add the following secrets:

- `NEXT_PUBLIC_API_URL`: Your backend API URL (e.g., `https://your-backend.run.app`)

### 3. Enable GitHub Pages

1. Go to **Settings > Pages**
2. **Source**: Select "GitHub Actions"
3. **Branch**: `main` (or your default branch)

### 4. Deploy

Push to the `main` branch:

```bash
git add .
git commit -m "Configure GitHub Pages deployment"
git push origin main
```

GitHub Actions will automatically:
1. Build the Next.js static export
2. Deploy to GitHub Pages
3. Make it available at: `https://your-username.github.io/repository-name`

## Configuration

### Environment Variables

The GitHub Actions workflow uses these environment variables:

```yaml
NEXT_PUBLIC_STATIC_EXPORT: 'true'
NEXT_PUBLIC_API_URL: ${{ secrets.NEXT_PUBLIC_API_URL }}
NEXT_PUBLIC_BASE_PATH: '/repository-name'  # Only if using subdirectory
```

### Base Path Configuration

If your repository name is not the same as your GitHub username, you'll need to set the base path:

1. Update `.github/workflows/deploy-frontend.yml`:
   ```yaml
   NEXT_PUBLIC_BASE_PATH: ${{ github.repository == 'username/flying-cloud' && '/flying-cloud' || '' }}
   ```

2. Or set it in GitHub Secrets if it's always the same

### Custom Domain (Optional)

1. Go to **Settings > Pages**
2. Enter your custom domain (e.g., `flying-cloud.com`)
3. Add a CNAME file to your repository root:
   ```
   flying-cloud.com
   ```

## Backend Configuration

### CORS Setup

Your backend needs to allow requests from GitHub Pages:

```kotlin
// In Application.kt
FRONTEND_URL=https://your-username.github.io/flying-cloud
```

Or for custom domain:
```kotlin
FRONTEND_URL=https://flying-cloud.com
```

### Environment Variables

```bash
# Backend .env
FRONTEND_URL=https://your-username.github.io/flying-cloud
NODE_ENV=production
```

## Testing Locally

Test the static export locally before deploying:

```bash
cd frontend
NEXT_PUBLIC_STATIC_EXPORT=true \
NEXT_PUBLIC_API_URL=https://your-backend-url.com \
npm run build

# Serve the static files
npx serve out
```

## Troubleshooting

### Issue: 404 Errors

**Solution**: Make sure `NEXT_PUBLIC_BASE_PATH` is set correctly if using subdirectory.

### Issue: API Calls Fail

**Solution**: 
1. Check CORS configuration in backend
2. Verify `NEXT_PUBLIC_API_URL` is set correctly
3. Check browser console for CORS errors

### Issue: Build Fails

**Solution**:
1. Check GitHub Actions logs
2. Verify all dependencies are in `package.json`
3. Check Node.js version (should be 20)

### Issue: Images Not Loading

**Solution**: Images are unoptimized in static export. Consider using external image hosting or optimize images before build.

## Cost Comparison

### GitHub Pages (Frontend)
- **Cost**: $0/month
- **Limits**: 1GB storage, 100GB bandwidth/month
- **Best for**: Static sites, low to medium traffic

### Alternative Options
- **Vercel**: Free tier available, better Next.js support
- **Netlify**: Free tier available, good for static sites
- **Cloudflare Pages**: Free tier, excellent performance

## Monitoring

### GitHub Actions
- Check deployment status: **Actions** tab
- View logs: Click on the workflow run

### GitHub Pages
- Check site status: **Settings > Pages**
- View deployment history: **Actions** tab

## Next Steps

1. ✅ Set up GitHub Secrets
2. ✅ Enable GitHub Pages
3. ✅ Push to main branch
4. ✅ Verify deployment
5. ✅ Test API calls
6. ✅ Configure custom domain (optional)

## Support

For issues:
1. Check GitHub Actions logs
2. Verify environment variables
3. Test static export locally
4. Check backend CORS configuration

