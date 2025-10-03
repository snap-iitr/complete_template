#!/bin/bash
set -e  # Stop on any error

echo "========== Setting up Frontend =========="
cd frontend

# Install dependencies
if [ ! -d "node_modules" ]; then
  echo "Installing frontend npm packages..."
  npm install
else
  echo "Frontend dependencies already installed."
fi

# Build React app
echo "Building frontend..."
npm run build
cd ..

echo "========== Setting up Backend =========="
cd backend

# Install dependencies
if [ ! -d "node_modules" ]; then
  echo "Installing backend npm packages..."
  npm install
else
  echo "Backend dependencies already installed."
fi
cd ..

echo "========== Building and Starting Docker Containers =========="
# Stop and remove existing containers and volumes
docker compose down -v

# Build all images
docker compose build

# Start containers
docker compose up -d

# Wait for MySQL to be healthy
echo "Waiting for MySQL to be healthy..."
until docker exec cp_data mysqladmin ping -h "localhost" --silent; do
  sleep 2
done

echo "========== Setup Complete =========="
echo "Frontend available at: http://localhost/"
echo "Backend API available at: http://localhost:80/api/"
