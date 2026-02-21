# bff-store

Backend for Frontend - Aggregates and transforms data from api-orders for the web-store frontend.

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | /health | Health check |
| GET | /bff/restaurants | List restaurants as cards |
| GET | /bff/restaurants/:id | Get restaurant with menu |
| GET | /bff/restaurants/:id/menu | Get available menu items |
| POST | /bff/orders | Create order |
| GET | /bff/orders | List customer orders |
| GET | /bff/orders/:id | Get order detail |

## Configuration

| Env Variable | Default | Description |
|---|---|---|
| PORT | 3002 | Server port |
| API_ORDERS_URL | http://localhost:3001 | api-orders base URL |

## Run

```bash
npm install
npm run dev
```

Requires api-orders running on port 3001.
