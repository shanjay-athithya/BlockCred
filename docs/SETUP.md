# Setup & configuration

## Prerequisites

- **Go** 1.21+
- **Node.js** 18+
- **MongoDB** (local or Atlas)
- **Pinata** (or compatible IPFS API) for file uploads

## Backend environment

Create `backend/.env` or export variables:

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | HTTP port | `8080` |
| `JWT_SECRET` | JWT signing secret | `dev-secret` |
| `MONGO_URI` | MongoDB URI | `mongodb://localhost:27017` |
| `MONGO_DATABASE` | Database name | `blockcred` |
| `ALLOWED_ORIGINS` | CORS (comma-separated, or `*`) | `*` |
| `PINATA_API_KEY` | Pinata API key | — |
| `PINATA_API_SECRET` | Pinata secret | — |
| `PINATA_GATEWAY_URL` | Gateway base | `https://gateway.pinata.cloud/ipfs/` |
| `BLOCKCHAIN_RPC_URL` | Optional RPC | `http://127.0.0.1:8545` |
| `CONTRACT_ADDRESS` | Optional contract | — |
| `PRIVATE_KEY` | Optional on-chain key | — |

If MongoDB is unreachable, the backend may use an **in-memory store** (development only).

## Backend run

```bash
cd backend
go mod tidy
go run .
# or: air
```

Health: `GET http://localhost:8080/health`

## Frontend environment

Optional `frontend/.env.local`:

| Variable | Example |
|----------|---------|
| `NEXT_PUBLIC_API_BASE_URL` | `http://localhost:8080/api` |

## Frontend run

```bash
cd frontend
npm install
npm run dev
```

App: `http://localhost:3000`

## End-to-end smoke test

1. Start MongoDB → backend → frontend.
2. Register a student (`/register`) or seed users; approve as admin.
3. Log in as COE/Faculty/Club → issue a certificate.
4. Open `/verify` with returned `cert_id` or use student **Verify** on dashboard.
