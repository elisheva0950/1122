#!/bin/sh
set -e

echo "Waiting for PostgreSQL to be ready..."

# Wait until the DB accepts connections
until npx prisma db execute --stdin <<< "SELECT 1" > /dev/null 2>&1; do
  sleep 1
done

echo "PostgreSQL is ready. Running migrations..."
npx prisma migrate deploy

echo "Starting application..."
node src/main.js
