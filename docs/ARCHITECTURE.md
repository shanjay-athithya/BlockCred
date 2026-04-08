# Architecture

## Purpose

BlockCred issues **tamper-evident academic credentials**: PDFs on **IPFS**, metadata and proofs in **MongoDB**, **issuer signatures**, and an **append-only transparency log (Merkle tree)** for verification. **Issuance and verification do not depend on a blockchain** for correctness; see **Blockchain usage** below.

## High-level diagram

```
┌─────────────────────────────────────────┐
│     Next.js 15 (App Router) UI          │
│  Admin · COE · Faculty · Club · Student │
└───────────────────┬─────────────────────┘
                    │ HTTPS + JWT
┌───────────────────▼─────────────────────┐
│     Go API (Gorilla Mux)               │
│  Auth · Users · RBAC · Certificates     │
│  Crypto · Transparency log · IPFS     │
└──────┬──────────────┬──────────────────┘
       │              │
┌──────▼──────┐ ┌─────▼──────────┐
│  MongoDB    │ │ IPFS (Pinata)  │
│  users,     │ │ PDFs + signed  │
│  certs, RBAC│ │ documents      │
└─────────────┘ └────────────────┘
```

## Issuance (logical steps)

1. Validate **issuer** (role + credential type) and **student**.
2. **Hash** file (e.g. SHA-256) and metadata.
3. **Upload** file to IPFS → CID / gateway URL.
4. **Sign** structured certificate data (issuer key).
5. **Append** to transparency log → Merkle root / proof index.
6. **Persist** `Certificate` in MongoDB (hashes, IPFS URLs, signature, Merkle path, status).

## Blockchain usage (optional)

The backend can attach an **optional** private-chain write **after** the DApp steps above (`internal/services/certificate.go`): if a `BlockchainServiceInterface` is non-nil, it calls `IssueCertificateOnChain`; **on failure**, issuance **still succeeds** (only `tx_hash` / `block_number` stay empty). If no node is available, the router sets the service to **`nil`** and the app runs **DApp-only** (IPFS + signatures + transparency log + MongoDB).

**Router** (`internal/router/router.go`): tries **Besu** → **GoEth** → **mock** → **`nil`**. When non-nil, extra HTTP routes under `/api/blockchain/*` are registered (status, issuer registration, on-chain verify/read). **Verification** for end users is driven by **signature + Merkle + DB + revocation**, not by requiring chain access.

Solidity under `backend/contracts/` and scripts under `backend/blockchain/` support this **optional** path; they are **not** required for the main product demo.

## Verification

1. Load certificate by `cert_id`.
2. Check **revocation**; verify **signature** and **Merkle proof** where applicable.
3. Return structured result (valid / invalid / revoked + proof details).

## Roles (summary)

| Role | Typical route | Main capabilities |
|------|----------------|-------------------|
| `ssn_main_admin` | `/admin` | Users, RBAC, departments, credential types, approvals |
| `coe` | `/coe` | Marksheets, degrees |
| `department_faculty` | `/faculty` | Bonafide, NOC |
| `club_coordinator` | `/club` | Participation certs |
| `external_verifier` | `/verifier` | Verify |
| `student_verifier` | `/student-verifier` | Approve students |
| `student` | `/student` | Own profile & certificates |

Login redirect uses **`dashboard_route`** from the user’s role (see backend RBAC).

## Certificate types (examples)

`marksheet`, `degree`, `bonafide`, `noc`, `participation_cert`, `nft_certificate` — configurable per **credential type** and issuer permissions.

## Student-facing behaviour (revoked certs)

Student list endpoints intentionally **omit revoked** certificates from “active holdings” so UI stays consistent after issuer revocation.

## Security (short)

- JWT (HS256), bcrypt passwords.
- Server-side permission checks for issue / approve / revoke (issuer or admin for revoke).
- CORS via `ALLOWED_ORIGINS`.
