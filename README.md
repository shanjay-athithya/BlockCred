# BlockCred

**BlockCred** is a web platform for **issuing and verifying academic credentials**. Institutions use **role-based dashboards** to issue PDF certificates stored on **IPFS**; each issuance is backed by **cryptographic signing** and an **append-only transparency log (Merkle tree)** in the backend. Verification is available **without** requiring a private blockchain in the default configuration.

---

## Features

- **Students:** registration, approval workflow, dashboard, certificate list, public verify/share flows  
- **Issuers (COE / faculty / club):** issue credentials by type, list & **revoke** own issuances  
- **Admins:** users, **RBAC** (roles, departments, credential types), statistics  
- **Verifiers:** dedicated dashboards; **public** `/verify` by certificate ID  
- **Optional:** bulk **courses / results** via Excel (`/add-result`)

---

## Quick start

```bash
# Terminal 1 — MongoDB running locally or set MONGO_URI to Atlas

cd backend
go mod tidy
go run .

# Terminal 2
cd frontend
npm install
npm run dev
```

- **API:** `http://localhost:8080`  
- **Health:** `http://localhost:8080/health`  
- **App:** `http://localhost:3000`  

Configure Pinata and secrets in `backend/.env` (see [docs/SETUP.md](./docs/SETUP.md)).

---

## Documentation

| | |
|---|---|
| **Index** | [docs/README.md](./docs/README.md) |
| **Architecture & flows** | [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) |
| **REST API** | [docs/API.md](./docs/API.md) |
| **Setup & env vars** | [docs/SETUP.md](./docs/SETUP.md) |
| **Repository layout** | [docs/PROJECT_STRUCTURE.md](./docs/PROJECT_STRUCTURE.md) |

---

## Tech stack

| Layer | Stack |
|-------|--------|
| Backend | Go 1.21+, Gorilla Mux, MongoDB, JWT, bcrypt, IPFS (Pinata) |
| Frontend | Next.js 15, React 19, TypeScript, Tailwind CSS 4, Biome |

---

## License

Specify your license here (e.g. MIT) for your FYP submission.
