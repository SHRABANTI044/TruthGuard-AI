@echo off
echo ========================================
echo ML-Based Fake News Detection System
echo ========================================
echo.
echo Starting all services...
echo.

echo [1/3] Starting ML Service (Python)...
start "ML Service" cmd /k "cd ai-service && python app_ml.py"
timeout /t 3 /nobreak >nul

echo [2/3] Starting Backend (Node.js)...
start "Backend" cmd /k "cd backend && node server.js"
timeout /t 2 /nobreak >nul

echo [3/3] Starting Frontend (React)...
start "Frontend" cmd /k "cd frontend && npm start"

echo.
echo ========================================
echo All services started!
echo ========================================
echo.
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:5000
echo ML API:   http://localhost:8000
echo.
echo Press any key to exit...
pause >nul
