#!/usr/bin/env bash
# run_local.sh - builds images and starts services via docker-compose
set -e
ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
export $(grep -v '^#' $ROOT_DIR/.env | xargs)
docker-compose -f docker-compose.yml -f docker-compose.override.yml build --pull --no-cache
docker-compose -f docker-compose.yml -f docker-compose.override.yml up -d
echo "Services starting. Backend: http://localhost:${BACKEND_PORT}, Frontend: http://localhost:${FRONTEND_PORT}"