# ============================================================
# Simbatech Construct — Makefile
# ============================================================

# === Variables ===
GO          := go
GOFLAGS     := -trimpath
BACKEND_DIR := backend
FRONTEND_DIR := frontend
DB_URL      ?= postgres://simbatech:simbatech@localhost:5432/simbatech?sslmode=disable
MIGRATE     := migrate -path $(BACKEND_DIR)/migrations -database "$(DB_URL)"

# === Default ===
.PHONY: help
help: ## Show this help
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-20s\033[0m %s\n", $$1, $$2}'

# ============================================================
# Infrastructure (Docker Compose)
# ============================================================

.PHONY: infra-up
infra-up: ## Start Postgres + Redis + MinIO
	docker compose -f docker/docker-compose.yml up -d
	@echo "Infra running:"
	@echo "  Postgres → localhost:5432"
	@echo "  Redis    → localhost:6379"
	@echo "  MinIO    → http://localhost:9001 (minioadmin/minioadmin)"

.PHONY: infra-down
infra-down: ## Stop infra
	docker compose -f docker/docker-compose.yml down

.PHONY: infra-logs
infra-logs: ## Tail infra logs
	docker compose -f docker/docker-compose.yml logs -f

.PHONY: infra-reset
infra-reset: ## ⚠️ Destroy infra volumes (data loss)
	docker compose -f docker/docker-compose.yml down -v

# ============================================================
# Database migrations
# ============================================================

.PHONY: migrate-up
migrate-up: ## Apply all migrations
	$(MIGRATE) up

.PHONY: migrate-down
migrate-down: ## Roll back last migration
	$(MIGRATE) down 1

.PHONY: migrate-new
migrate-new: ## Create new migration: make migrate-new name=add_users
	@test -n "$(name)" || (echo "Usage: make migrate-new name=add_users" && exit 1)
	migrate create -ext sql -dir $(BACKEND_DIR)/migrations -seq $(name)

.PHONY: migrate-force
migrate-force: ## Force migration version: make migrate-force v=1
	@test -n "$(v)" || (echo "Usage: make migrate-force v=1" && exit 1)
	$(MIGRATE) force $(v)

.PHONY: migrate-version
migrate-version: ## Show current migration version
	$(MIGRATE) version

# ============================================================
# Backend (Go)
# ============================================================

.PHONY: backend-deps
backend-deps: ## Install Go tooling (sqlc, migrate, air)
	cd $(BACKEND_DIR) && \
	$(GO) install github.com/sqlc-dev/sqlc/cmd/sqlc@latest && \
	$(GO) install -tags 'postgres' github.com/golang-migrate/migrate/v4/cmd/migrate@latest && \
	$(GO) install github.com/air-verse/air@latest

.PHONY: backend-dev
backend-dev: ## Run backend with hot reload (air)
	cd $(BACKEND_DIR) && air

.PHONY: backend-run
backend-run: ## Run backend once
	cd $(BACKEND_DIR) && $(GO) run ./cmd/server

.PHONY: backend-build
backend-build: ## Build backend binary
	cd $(BACKEND_DIR) && $(GO) build $(GOFLAGS) -o bin/server ./cmd/server

.PHONY: backend-test
backend-test: ## Run Go tests
	cd $(BACKEND_DIR) && $(GO) test -race -cover ./...

.PHONY: backend-tidy
backend-tidy: ## go mod tidy
	cd $(BACKEND_DIR) && $(GO) mod tidy

# ============================================================
# sqlc codegen
# ============================================================

.PHONY: sqlc-gen
sqlc-gen: ## Generate Go from SQL queries
	cd $(BACKEND_DIR) && sqlc generate

.PHONY: sqlc-verify
sqlc-verify: ## Verify sqlc config
	cd $(BACKEND_DIR) && sqlc verify

# ============================================================
# Frontend (Next.js)
# ============================================================

.PHONY: frontend-deps
frontend-deps: ## Install npm packages
	cd $(FRONTEND_DIR) && npm install

.PHONY: frontend-dev
frontend-dev: ## Run Next.js dev server
	cd $(FRONTEND_DIR) && npm run dev

.PHONY: frontend-build
frontend-build: ## Production build
	cd $(FRONTEND_DIR) && npm run build

.PHONY: frontend-lint
frontend-lint: ## ESLint + TypeScript check
	cd $(FRONTEND_DIR) && npm run lint && npx tsc --noEmit

.PHONY: frontend-shadcn
frontend-shadcn: ## Add shadcn/ui component: make frontend-shadcn c=button
	@test -n "$(c)" || (echo "Usage: make frontend-shadcn c=button" && exit 1)
	cd $(FRONTEND_DIR) && npx shadcn@latest add $(c)

# ============================================================
# Full dev environment
# ============================================================

.PHONY: dev
dev: infra-up migrate-up ## Start everything (infra + migrate)
	@echo "Run 'make backend-dev' and 'make frontend-dev' in separate terminals"

.PHONY: clean
clean: ## Clean build artifacts
	rm -rf $(BACKEND_DIR)/bin $(FRONTEND_DIR)/.next $(FRONTEND_DIR)/out

.PHONY: fresh
fresh: clean infra-reset ## ⚠️ Full reset (data loss) + restart
	$(MAKE) infra-up migrate-up

