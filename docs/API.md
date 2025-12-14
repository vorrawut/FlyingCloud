# Flying Cloud API Documentation

## Base URL

- **Development**: `http://localhost:3002`
- **Production**: TBD

## Authentication

Currently, no authentication is required for Phase 1 MVP. All endpoints are publicly accessible.

## Endpoints

### Health Check

#### GET /health

Check if the service is running.

**Response:**
```json
{
  "status": "ok",
  "service": "flying-cloud-backend"
}
```

**Status Codes:**
- `200 OK` - Service is running

---

### Shipping Rates

#### GET /api/shipping/rates

Search for shipping rates based on origin, destination, and weight.

**Query Parameters:**
- `origin` (required) - Origin city (e.g., "Bangkok", "Chiang Mai", "Phuket")
- `destination` (required) - Destination country (e.g., "Singapore", "Malaysia", "China")
- `weight` (required) - Package weight in kilograms (e.g., "2.5")

**Example Request:**
```
GET /api/shipping/rates?origin=Bangkok&destination=Singapore&weight=2.5
```

**Response:**
```json
{
  "rates": [
    {
      "carrier": "DHL Express",
      "serviceType": "Express",
      "priceTHB": 850.0,
      "estimatedDays": 2,
      "weightRange": {
        "min": 0.1,
        "max": 5.0
      }
    },
    {
      "carrier": "Thai Post EMS",
      "serviceType": "Standard",
      "priceTHB": 450.0,
      "estimatedDays": 5,
      "weightRange": {
        "min": 0.1,
        "max": 5.0
      }
    }
  ],
  "searchParams": {
    "origin": "Bangkok",
    "destination": "Singapore",
    "weight": 2.5
  }
}
```

**Status Codes:**
- `200 OK` - Success
- `400 Bad Request` - Missing or invalid parameters
- `500 Internal Server Error` - Server error

**Error Response:**
```json
{
  "error": "Missing required parameters: origin, destination, weight"
}
```

---

### Destinations

#### GET /api/shipping/destinations

Get a list of all available destination countries.

**Example Request:**
```
GET /api/shipping/destinations
```

**Response:**
```json
{
  "destinations": [
    "China",
    "Hong Kong",
    "Indonesia",
    "Japan",
    "Malaysia",
    "Singapore",
    "Taiwan"
  ]
}
```

**Status Codes:**
- `200 OK` - Success
- `500 Internal Server Error` - Server error

---

### Origins

#### GET /api/shipping/origins

Get a list of all available origin cities.

**Example Request:**
```
GET /api/shipping/origins
```

**Response:**
```json
{
  "origins": [
    "Bangkok",
    "Chiang Mai",
    "Phuket"
  ]
}
```

**Status Codes:**
- `200 OK` - Success
- `500 Internal Server Error` - Server error

---

## Data Models

### ShippingRateResponse

```typescript
{
  carrier: string          // Carrier name (e.g., "DHL Express")
  serviceType: string      // Service type (e.g., "Express", "Standard", "Economy")
  priceTHB: number         // Price in Thai Baht
  estimatedDays: number    // Estimated delivery time in days
  weightRange: {
    min: number           // Minimum weight in kg
    max: number           // Maximum weight in kg
  }
}
```

### SearchParams

```typescript
{
  origin: string          // Origin city
  destination: string     // Destination country
  weight: number         // Package weight in kg
}
```

## Rate Filtering

Rates are filtered based on:
1. **Origin** - Must match exactly
2. **Destination** - Must match exactly
3. **Weight** - Must fall within the `weightRange.min` and `weightRange.max`

Results are sorted by `priceTHB` in ascending order (cheapest first).

## Supported Origins

- Bangkok
- Chiang Mai
- Phuket

## Supported Destinations

- Singapore
- Malaysia
- China
- Japan
- Taiwan
- Hong Kong
- Indonesia

## Supported Carriers

- DHL Express
- Thai Post EMS
- FedEx
- UPS
- Kerry Express
- J&T Express

## Rate Information

**Note:** Rates are estimates based on carrier rate sheets and public information. Final pricing may vary and will be confirmed by the carrier when booking.

**Service Types:**
- **Express** - Fastest delivery (typically 2-4 days)
- **Standard** - Standard delivery (typically 5-10 days)
- **Economy** - Most economical option (typically 8-14 days)

## Error Handling

All errors follow this format:

```json
{
  "error": "Error message description"
}
```

Common error scenarios:
- Missing required parameters
- Invalid weight (must be positive number)
- Database connection issues
- Invalid origin or destination

## Rate Limiting

Currently, no rate limiting is implemented for Phase 1 MVP. This may be added in future phases.

## CORS

CORS is enabled for:
- `http://localhost:3003` (development frontend)
- Production frontend URL (TBD)

## Versioning

API versioning is not currently implemented. All endpoints are under `/api/`.

Future versions may use:
- `/api/v1/shipping/rates`
- `/api/v2/shipping/rates`

## Support

For API issues or questions:
- Check the [README.md](../../README.md)
- Review [QUICK_START.md](../../QUICK_START.md)
- Check backend logs for detailed error messages

---

**Last Updated:** 2025-01-XX
