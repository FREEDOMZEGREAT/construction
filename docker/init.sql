-- ============================================================
-- Simbatech Construct — Postgres init script
-- Runs once at first container startup (docker-entrypoint-initdb.d)
-- ============================================================

-- Enable extensions needed by the app
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "citext";       -- case-insensitive email
CREATE EXTENSION IF NOT EXISTS "pgcrypto";      -- gen_random_uuid() fallback

-- Default timezone — Ethiopia is EAT (UTC+3), no DST
-- Per SRS NFR-LOC-008
SET timezone TO 'Africa/Addis_Ababa';

-- Strict money handling — never use float for currency (SRS BR-015)
-- All monetary columns will use numeric(18,2)

-- Create app role (separate from superuser) for the backend
-- This role will be granted only the privileges it needs
DO $$
BEGIN
    IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'simbatech_app') THEN
        CREATE ROLE simbatech_app WITH LOGIN PASSWORD 'simbatech_app' NOSUPERUSER NOCREATEDB NOCREATEROLE;
    END IF;
END $$;

-- Grant app role access to the database
GRANT CONNECT ON DATABASE simbatech TO simbatech_app;

-- Note: schema-level grants happen in migrations after tables are created
-- so we don't grant schema privileges here

-- Set default search_path for app role
ALTER ROLE simbatech_app SET search_path TO public;

-- Helpful log message
\echo 'Simbatech Postgres initialized.'
\echo 'Extensions: uuid-ossp, citext, pgcrypto'
\echo 'App role:   simbatech_app (use this in DATABASE_URL for backend)'
\echo 'Timezone:   Africa/Addis_Ababa (EAT, UTC+3)'
