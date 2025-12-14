# Flying Cloud - Performance Optimization Guide

This guide covers performance optimization strategies for Flying Cloud.

## Backend Performance

### Database Optimization

#### Indexes

Ensure MongoDB indexes are created:

```javascript
// In MongoDB shell
db.shipping_rates.createIndex({ origin: 1, destination: 1 })
db.shipping_rates.createIndex({ "weightRange.min": 1, "weightRange.max": 1 })
db.shipping_rates.createIndex({ priceTHB: 1 })
```

#### Query Optimization

- Use projection to limit returned fields
- Use compound indexes for common queries
- Cache frequently accessed data

### API Response Time

**Target:** < 200ms (p95)

**Optimization Strategies:**
- Database query optimization
- Response caching
- Connection pooling
- Async processing where possible

### Caching Strategy

#### Rate Caching

Cache shipping rates for:
- Common routes (Bangkok → Singapore, etc.)
- Standard weight ranges
- TTL: 1 hour (rates don't change frequently)

#### Implementation Example

```kotlin
// Use Redis or in-memory cache
val cacheKey = "rates:$origin:$destination:$weight"
val cachedRates = cache.get(cacheKey)
if (cachedRates != null) {
    return cachedRates
}
// Fetch from DB and cache
```

## Frontend Performance

### Bundle Size Optimization

**Target:** < 200KB (gzipped)

**Strategies:**
- Code splitting
- Tree shaking
- Dynamic imports
- Image optimization

### Loading Performance

**Targets:**
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Largest Contentful Paint: < 2.5s

**Optimization Strategies:**
- Server-side rendering (Next.js default)
- Static generation where possible
- Lazy loading components
- Optimize images

### API Request Optimization

- Debounce search inputs
- Cache API responses
- Use request deduplication
- Implement request cancellation

## Database Performance

### MongoDB Optimization

#### Connection Pooling

```kotlin
// In Database.kt
val connectionOptions = MongoClientSettings.builder()
    .applyConnectionString(ConnectionString(mongoUri))
    .applyToConnectionPoolSettings { builder ->
        builder.maxSize(50)
        builder.minSize(5)
    }
    .build()
```

#### Query Optimization

- Use indexes for all query fields
- Limit result sets
- Use projection to reduce data transfer
- Avoid N+1 queries

### Data Volume Management

- Archive old search history (if implemented)
- Clean up expired cache entries
- Monitor database size

## Caching Strategies

### Client-Side Caching

```typescript
// Cache API responses in browser
const cache = new Map<string, { data: any; timestamp: number }>()
const CACHE_TTL = 5 * 60 * 1000 // 5 minutes

function getCached(key: string) {
  const cached = cache.get(key)
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data
  }
  return null
}
```

### Server-Side Caching

- Redis for distributed caching
- In-memory cache for single instance
- CDN for static assets

## Monitoring

### Key Metrics

- **API Response Time** (p50, p95, p99)
- **Error Rate**
- **Request Rate**
- **Database Query Time**
- **Cache Hit Rate**

### Tools

- Application logs
- APM tools (New Relic, Datadog)
- Database monitoring (MongoDB Atlas)
- Browser performance (Lighthouse)

## Performance Testing

### Load Testing

```bash
# Using Apache Bench
ab -n 1000 -c 10 "http://localhost:3002/api/shipping/rates?origin=Bangkok&destination=Singapore&weight=2.5"

# Using wrk
wrk -t4 -c100 -d30s "http://localhost:3002/api/shipping/rates?origin=Bangkok&destination=Singapore&weight=2.5"
```

### Stress Testing

- Test with 10x normal load
- Test with slow database connections
- Test with high error rates

## Optimization Checklist

### Backend
- [ ] Database indexes created
- [ ] Connection pooling configured
- [ ] Response caching implemented
- [ ] Query optimization done
- [ ] Error handling optimized

### Frontend
- [ ] Bundle size optimized
- [ ] Code splitting implemented
- [ ] Images optimized
- [ ] API requests optimized
- [ ] Loading states implemented

### Infrastructure
- [ ] CDN configured
- [ ] Caching layer added
- [ ] Load balancing configured
- [ ] Monitoring set up
- [ ] Alerts configured

## Best Practices

1. **Measure First** - Don't optimize without metrics
2. **Profile** - Identify actual bottlenecks
3. **Cache Wisely** - Cache what changes infrequently
4. **Monitor** - Track performance over time
5. **Test** - Load test before production

## Performance Budget

### Backend
- API response time: < 200ms (p95)
- Database query time: < 100ms (p95)
- Error rate: < 0.1%

### Frontend
- Bundle size: < 200KB (gzipped)
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Lighthouse score: > 90

---

**For more information:**
- [TESTING.md](./TESTING.md) - Testing guide
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Deployment guide
