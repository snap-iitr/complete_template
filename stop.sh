#!/bin/bash
set -e

echo "========== Stopping and removing containers =========="
docker compose down

echo "========== Removing volumes =========="
docker volume rm db_data frontend_dist 2>/dev/null || true

echo "========== Removing specific Docker images =========="
docker rmi -f complete_template-back complete_template-apache complete_template-front 2>/dev/null || true

echo "========== Clean complete =========="
