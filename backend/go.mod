module github.com/FREEDOMZEGREAT/construction.git

go 1.27.1

require (
	github.com/go-chi/chi/v5 v5.1.0
	github.com/go-chi/cors v1.2.1
	github.com/jackc/pgx/v5 v5.7.1
	github.com/jackc/pgx/v5/pgxpool v5.7.1
	github.com/sqlc-dev/pq v1.10.0 // indirect, required by sqlc
	github.com/golang-jwt/jwt/v5 v5.2.1
	golang.org/x/crypto v0.27.0
	github.com/google/uuid v1.6.0
	github.com/go-playground/validator/v10 v10.22.1
	github.com/spf13/viper v1.19.0
	go.uber.org/zap v1.27.0
	github.com/redis/go-redis/v9 v9.6.1
)