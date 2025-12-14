# Flying Cloud - Testing Guide

This guide covers testing strategies and procedures for Flying Cloud.

## Testing Strategy

### Backend Testing

#### Unit Tests

```bash
cd backend
./gradlew test
```

#### Integration Tests

Test API endpoints with actual MongoDB:

```bash
# Start MongoDB
docker run -d -p 27017:27017 --name test-mongodb mongo:7.0

# Run tests
cd backend
MONGODB_URI=mongodb://localhost:27017/flying_cloud_test ./gradlew test
```

#### Manual API Testing

```bash
# Health check
curl http://localhost:3002/health

# Get destinations
curl http://localhost:3002/api/shipping/destinations

# Get origins
curl http://localhost:3002/api/shipping/origins

# Search rates
curl "http://localhost:3002/api/shipping/rates?origin=Bangkok&destination=Singapore&weight=2.5"
```

### Frontend Testing

#### Type Checking

```bash
cd frontend
npm run type-check
```

#### Linting

```bash
cd frontend
npm run lint
```

#### Build Test

```bash
cd frontend
npm run build
```

#### Manual Testing Checklist

- [ ] Search form validation works
- [ ] Rate search returns results
- [ ] Error messages display correctly
- [ ] Loading states work
- [ ] Mobile responsive design
- [ ] Dark mode works
- [ ] Links to carrier websites work
- [ ] Navigation between pages works

## End-to-End Testing

### Test Scenarios

#### 1. Basic Rate Search

1. Open frontend (http://localhost:3003)
2. Select origin: Bangkok
3. Select destination: Singapore
4. Enter weight: 2.5
5. Click "Search Rates"
6. **Expected:** List of rates displayed, sorted by price

#### 2. Empty Results

1. Select origin: Bangkok
2. Select destination: Singapore
3. Enter weight: 100 (very heavy)
4. Click "Search Rates"
5. **Expected:** Empty state message or no results

#### 3. Invalid Input

1. Leave weight field empty
2. Click "Search Rates"
3. **Expected:** Error message displayed

#### 4. Navigation

1. Click "About" link
2. **Expected:** About page loads
3. Click "Back to Search"
4. **Expected:** Returns to main page

## Performance Testing

### Backend Performance

```bash
# Test API response time
time curl "http://localhost:3002/api/shipping/rates?origin=Bangkok&destination=Singapore&weight=2.5"

# Load test (requires Apache Bench or similar)
ab -n 100 -c 10 "http://localhost:3002/api/shipping/rates?origin=Bangkok&destination=Singapore&weight=2.5"
```

### Frontend Performance

- Use Chrome DevTools Lighthouse
- Check bundle size: `npm run build` and review output
- Test on slow 3G connection
- Test on mobile devices

## Database Testing

### Seed Data Verification

```bash
# Connect to MongoDB
mongosh "mongodb://admin:admin123@localhost:27017/flying_cloud?authSource=admin"

# Check collection
use flying_cloud
db.shipping_rates.countDocuments()

# Check sample data
db.shipping_rates.findOne()

# Check distinct destinations
db.shipping_rates.distinct("destination")

# Check distinct origins
db.shipping_rates.distinct("origin")
```

### Data Integrity

```bash
# Verify all rates have required fields
db.shipping_rates.find({
  $or: [
    { origin: { $exists: false } },
    { destination: { $exists: false } },
    { carrier: { $exists: false } },
    { priceTHB: { $exists: false } },
    { estimatedDays: { $exists: false } }
  ]
})
```

## Security Testing

### API Security

- [ ] CORS configured correctly
- [ ] No sensitive data in error messages
- [ ] Input validation works
- [ ] SQL injection attempts fail (MongoDB injection)
- [ ] Rate limiting (if implemented)

### Frontend Security

- [ ] No API keys exposed in client code
- [ ] XSS protection (React handles this)
- [ ] HTTPS enforced in production
- [ ] Content Security Policy headers

## Browser Testing

### Supported Browsers

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

### Test Checklist

- [ ] Desktop Chrome
- [ ] Desktop Firefox
- [ ] Desktop Safari
- [ ] Mobile Chrome (Android)
- [ ] Mobile Safari (iOS)
- [ ] Tablet view

## Accessibility Testing

### Checklist

- [ ] Keyboard navigation works
- [ ] Screen reader compatible
- [ ] Color contrast meets WCAG AA
- [ ] Form labels are associated
- [ ] Error messages are accessible
- [ ] Focus indicators visible

### Tools

- Chrome DevTools Lighthouse
- axe DevTools extension
- WAVE browser extension

## Load Testing

### Backend Load Test

```bash
# Using Apache Bench
ab -n 1000 -c 10 "http://localhost:3002/api/shipping/rates?origin=Bangkok&destination=Singapore&weight=2.5"

# Using wrk
wrk -t4 -c100 -d30s "http://localhost:3002/api/shipping/rates?origin=Bangkok&destination=Singapore&weight=2.5"
```

### Expected Performance

- API response time: < 200ms (p95)
- Frontend load time: < 2s
- Time to interactive: < 3s

## Continuous Integration

CI runs automatically on:
- Push to main/develop branches
- Pull requests

See `.github/workflows/ci.yml` for CI configuration.

## Test Data

### Seed Test Data

```bash
cd backend
./gradlew seed
```

This creates ~40+ shipping rate entries covering:
- 3 origin cities
- 7 destinations
- 5 carriers
- Multiple service types

## Troubleshooting Tests

### Backend Tests Fail

1. Check MongoDB is running
2. Verify MONGODB_URI is correct
3. Check logs: `./gradlew test --info`

### Frontend Tests Fail

1. Check Node.js version (20+)
2. Clear node_modules: `rm -rf node_modules && npm install`
3. Check TypeScript errors: `npm run type-check`

### Docker Tests Fail

1. Check Docker is running
2. Verify Dockerfile syntax
3. Check build logs: `docker build --no-cache .`

---

**For more information, see:**
- [QUICK_START.md](../QUICK_START.md) - Setup guide
- [API.md](./API.md) - API documentation
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Deployment guide
