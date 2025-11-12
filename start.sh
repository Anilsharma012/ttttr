#!/bin/bash

# Start backend in background
cd backend1
echo "Starting backend on port 3001..."
NODE_ENV=development SKIP_SEED=1 node index.js 2>&1 | sed 's/^/[BACKEND] /' &
BACKEND_PID=$!
cd ..

# Wait for backend to start
echo "Waiting for backend to initialize..."
sleep 8

# Start frontend  
cd Frontend1
echo "Starting frontend on port 5000..."
export PORT=5000
export DANGEROUSLY_DISABLE_HOST_CHECK=true
export WDS_SOCKET_PORT=0
export NODE_OPTIONS="--max-old-space-size=4096"
export BROWSER=none
exec npm start
