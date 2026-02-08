# Troubleshooting Guide

## Common Issues and Solutions

### 1. "npm run dev" stops or fails

**Possible causes:**
- Missing dependencies
- Port conflicts
- MongoDB not running
- Python dependencies missing

**Solutions:**
```bash
# Install all dependencies
npm run install:all

# Or install manually:
npm install
cd frontend && npm install && cd ..
cd backend && npm install && cd ..
cd ai-service && pip install -r requirements.txt
```

### 2. AI Service fails to start

**Error: "No module named 'fastapi'"**
```bash
cd ai-service
pip install -r requirements.txt
```

**Error: "Can't find model 'en_core_web_sm'"**
```bash
python -m spacy download en_core_web_sm
```

**Error: "Tesseract not found"**
- Windows: Download from https://github.com/UB-Mannheim/tesseract/wiki
- Linux: `sudo apt-get install tesseract-ocr`
- macOS: `brew install tesseract`

### 3. Backend connection errors

**Error: "MongoDB connection failed"**
- Install MongoDB: https://www.mongodb.com/try/download/community
- Start MongoDB service
- Check if running: `mongosh` (should connect)

**Error: "AI service not responding"**
- Make sure AI service is running on port 8000
- Check: http://localhost:8000 (should show "Fake News Detection AI Service is running")

### 4. Frontend issues

**Error: "Module not found"**
```bash
cd frontend
npm install
```

**Error: "Tailwind styles not working"**
- Check if postcss.config.js exists
- Restart the frontend server

### 5. Port conflicts

If ports 3000, 5000, or 8000 are busy:

**Change frontend port:**
```bash
cd frontend
PORT=3001 npm start
```

**Change backend port:**
Edit `backend/.env`:
```
PORT=5001
```

**Change AI service port:**
Edit `ai-service/app.py`, line at bottom:
```python
uvicorn.run(app, host="0.0.0.0", port=8001)
```

## Step-by-Step Startup

### Method 1: Automatic (Windows)
```bash
start.bat
```

### Method 2: Automatic (Linux/Mac)
```bash
chmod +x start.sh
./start.sh
```

### Method 3: Manual
```bash
# Terminal 1 - AI Service
cd ai-service
python app.py

# Terminal 2 - Backend
cd backend
npm run dev

# Terminal 3 - Frontend
cd frontend
npm start
```

## Verification Steps

1. **AI Service**: http://localhost:8000 → Should show service message
2. **Backend**: http://localhost:5000/api/health → Should return {"status": "OK"}
3. **Frontend**: http://localhost:3000 → Should show the web interface
4. **Test**: Try analyzing some text to ensure everything works

## Getting Help

If you're still having issues:
1. Check the console/terminal for error messages
2. Make sure all prerequisites are installed
3. Try the manual startup method to see which service fails
4. Check the logs for specific error details