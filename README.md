# Simbatech Construct

Multi-tenant construction management SaaS for the Ethiopian market.
Per SRS SC-SRS-001 v1.0 — Phase 1 MVP.

## Stack
- **Backend**: Go 1.22+ · Chi router · sqlc + pgx · golang-migrate
- **Frontend**: Next.js 15 (App Router) · TypeScript · Tailwind · shadcn/ui
- **Data**: PostgreSQL 16 · Redis 7 · MinIO (S3-compatible)
- **Infra**: Docker Compose for local dev

## Quick start

```bash
# 1. Start infrastructure (Postgres, Redis, MinIO)
make infra-up

# 2. Run DB migrations
make migrate-up

# 3. Generate sqlc code (after first migration)
make sqlc-gen

# 4. Start backend (terminal 1)
make backend-dev

# 5. Start frontend (terminal 2)
make frontend-dev
```

Backend → http://localhost:8080
Frontend → http://localhost:3000
API docs (OpenAPI) → http://localhost:8080/swagger

## Project structure

```
simbatech-construct/
├── backend/                 # Go modular monolith
│   ├── cmd/server/          # main entry point
│   ├── internal/
│   │   ├── config/          # env loading
│   │   ├── db/              # pgx pool + sqlc generated
│   │   ├── server/          # HTTP server, middleware, router
│   │   ├── modules/         # business modules (one per SRS module)
│   │   │   ├── auth/
│   │   │   ├── org/
│   │   │   ├── user/
│   │   │   ├── project/
│   │   │   ├── boq/
│   │   │   └── ...
│   │   └── pkg/             # shared utilities (jwt, hash, validate)
│   ├── migrations/          # golang-migrate SQL files
│   ├── sqlc/                # sqlc.yaml + queries
│   └── configs/
├── frontend/                # Next.js app
│   ├── app/                 # App Router pages
│   ├── components/          # shadcn/ui + custom
│   ├── lib/                 # api client, hooks, utils
│   └── public/
├── docker/                  # compose + init scripts
└── docs/                    # SRS, design system, ADRs
```

## Development

```bash
make help          # see all commands
make infra-up      # start Postgres + Redis + MinIO
make infra-down    # stop infra
make migrate-up    # apply migrations
make migrate-new name=add_users   # create new migration
make sqlc-gen      # regenerate sqlc code
make backend-dev   # run backend with hot reload
make backend-test  # run Go tests
make frontend-dev  # run Next.js dev server
make frontend-lint # eslint + tsc
```

## Module map (SRS alignment)

| Module | SRS ref | Status |
|--------|---------|--------|
| Auth | M01 FR-AUTH | Step 3 |
| Organization | M02 FR-ORG | Step 4 |
| User/RBAC | M02 FR-USER | Step 4 |
| Project | M02 FR-PROJ | Step 5 |
| BOQ | M03 FR-BOQ | Step 6 |
| Budget | M04 FR-BUD | Step 7 |
| Schedule | M05 FR-SCH | TBD |
| Procurement | M06 FR-PROC | Step 8 |
| Materials | M07 FR-MAT | Step 9 |
| Site Ops | M08 FR-SITE | Step 10 |
| Contractor | M09 FR-CON | Phase 2 |
| Payment Cert | M10 FR-PAY | Phase 2 |
| Expenses | M11 FR-EXP | Step 11 |
| Workforce | M12 FR-HR | Phase 2 |
| Equipment | M13 FR-EQP | Phase 2 |
| Documents | M14 FR-DOC | Step 11 |
| Quality/Safety | M15 FR-QA/SAFE | Phase 2 |
| Workflow | M16 FR-WF | Step 11 |
| Reports | M17 FR-REP | Step 13 |
| Notifications | M18 FR-NOT | Step 14 |
| Mobile API | M19 FR-MOB | Phase 3 |
| Platform Admin | M20 FR-ADMIN | Step 15 |

## License
Proprietary — Simbatech Trading PLC
