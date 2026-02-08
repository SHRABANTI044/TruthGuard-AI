#!/bin/bash

echo "========================================"
echo "ML-Based Fake News Detection System"
echo "========================================"
echo ""
echo "Starting all services..."
echo ""

# Start ML Service
echo "[1/3] Starting ML Service (Python)..."
cd ai-service
python app_ml.py &
ML_PID=$!
cd ..
sleep 3

# Start Backend
echo "[2/3] Starting Backend (Node.js)..."
cd backend
node server.js &
BACKEND_PID=$!
cd ..
sleep 2

# Start Frontend
echo "[3/3] Starting Frontend (React)..."
cd frontend
npm start &
FRONTEND_PID=$!
cd ..

echo ""
echo "========================================"
echo "All services started!"
echo "========================================"
echo ""
echo "Frontend: http://localhost:3000"
echo "Backend:  http://localhost:5000"
echo "ML API:   http://localhost:8000"
echo ""
echo "Press Ctrl+C to stop all services"
echo ""

# Wait for Ctrl+C
trap "kill $ML_PID $BACKEND_PID $FRONTEND_PID; exit" INT
wait
