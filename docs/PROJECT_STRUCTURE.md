# Project structure

```
BlockCred/
├── README.md                 # Project overview (start here)
├── docs/                     # Detailed documentation
│   ├── README.md             # Documentation index
│   ├── ARCHITECTURE.md
│   ├── API.md
│   ├── SETUP.md
│   └── PROJECT_STRUCTURE.md  # This file
├── backend/
│   ├── main.go               # Entry point
│   ├── go.mod
│   ├── .air.toml             # Hot reload (optional)
│   ├── internal/
│   │   ├── config/           # Environment loading
│   │   ├── models/           # User, certificate, RBAC, etc.
│   │   ├── store/            # MongoDB + in-memory
│   │   ├── services/         # Business logic
│   │   ├── http/handlers/    # REST handlers
│   │   └── router/           # Routes, CORS, middleware
│   ├── contracts/          # Solidity (reference / optional)
│   └── scripts/              # Helper scripts
└── frontend/
    ├── src/
    │   ├── app/              # Next.js App Router pages
    │   ├── components/       # UI by feature
    │   ├── hooks/
    │   ├── lib/              # API client, auth helpers
    │   ├── services/
    │   └── types/
    ├── package.json
    └── public/
```

## Frontend routes (summary)

| Path | Role / use |
|------|------------|
| `/`, `/login`, `/register` | Public |
| `/dashboard` | Fallback; may redirect via `dashboard_route` |
| `/admin` | Admin |
| `/coe`, `/faculty`, `/club` | Issuers |
| `/verifier`, `/student-verifier` | Verifiers |
| `/student`, `/student-wallet` | Student |
| `/share/[studentId]`, `/verify` | Public share / verify |
| `/add-result` | Courses & results upload |
