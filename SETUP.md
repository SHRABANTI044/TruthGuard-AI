# Setup Guide - ML-Based Fake News Detector

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **Python** (v3.8 or higher) - [Download](https://www.python.org/)
- **npm** (comes with Node.js)
- **pip** (comes with Python)

## Step-by-Step Installation

### Step 1: Clone the Repository

```bash
git clone <your-repository-url>
cd fake-news-detector
```

### Step 2: Install Frontend Dependencies

```bash
cd frontend
npm install
cd ..
```

**What this installs:**
- React
- Axios (for API calls)
- Tailwind CSS (for styling)

### Step 3: Install Backend Dependencies

```bash
cd backend
npm install
cd ..
```

**What this installs:**
- Express (web server)
- CORS (cross-origin requests)
- Axios (for ML service calls)
- Multer (file uploads)

### Step 4: Install Python ML Dependencies

```bash
cd ai-service
pip install -r requirements.txt
cd ..
```

**What this installs:**
- FastAPI (web framework)
- scikit-learn (ML library)
- uvicorn (ASGI server)
- langdetect (language detection)

## Running the Application

### Method 1: Automatic Start (Recommended)

**Windows:**
```bash
start.bat
```

**Linux/Mac:**
```bash
chmod +x start.sh
./start.sh
```

This will start all three services automatically.

### Method 2: Manual Start (For Development)

Open 3 separate terminal windows:

**Terminal 1 - ML Service:**
```bash
cd ai-service
python app_ml.py
```
Wait for: "Uvicorn running on http://0.0.0.0:8000"

**Terminal 2 - Backend:**
```bash
cd backend
node server.js
```
Wait for: "Backend server running on port 5000"

**Terminal 3 - Frontend:**
```bash
cd frontend
npm start
```
Wait for: Browser opens to http://localhost:3000

## Verification

### 1. Check ML Service
Open: http://localhost:8000
Should see: `{"message": "ML-Based Fake News Detection System", ...}`

### 2. Check Backend
Open: http://localhost:5000/api/health
Should see: `{"status": "OK", "message": "Backend is running"}`

### 3. Check Frontend
Open: http://localhost:3000
Should see: Fake News Detector interface

## Testing the System

### Test 1: Fake News Detection

1. Go to http://localhost:3000
2. Paste this text:
```
BREAKING!!! Doctors don't want you to know this SECRET cure for cancer!
```
3. Click "Analyze Text"
4. Should show: **FAKE** with high confidence

### Test 2: Real News Detection

1. Paste this text:
```
According to the official CBSE notification, exam dates have been announced on cbse.gov.in
```
2. Click "Analyze Text"
3. Should show: **REAL** with high confidence

## Troubleshooting

### Port Already in Use

**Error:** `EADDRINUSE: address already in use`

**Solution:**

**Windows:**
```bash
# Find process using port 8000
netstat -ano | findstr :8000
# Kill process (replace PID with actual number)
taskkill /F /PID <PID>
```

**Linux/Mac:**
```bash
# Find and kill process on port 8000
lsof -ti:8000 | xargs kill -9
```

### Python Module Not Found

**Error:** `ModuleNotFoundError: No module named 'fastapi'`

**Solution:**
```bash
cd ai-service
pip install -r requirements.txt
```

### npm Install Fails

**Error:** `npm ERR! code ENOENT`

**Solution:**
```bash
# Clear npm cache
npm cache clean --force
# Try again
npm install
```

### ML Model Not Training

**Error:** Model shows low accuracy or errors

**Solution:**
The model trains automatically on first use. To retrain:
```bash
curl -X POST http://localhost:8000/retrain
```

## Project Structure After Setup

```
fake-news-detector/
├── frontend/
│   ├── node_modules/          # Installed
│   ├── src/
│   │   ├── App.js
│   │   └── App.css
│   └── package.json
│
├── backend/
│   ├── node_modules/          # Installed
│   ├── server.js
│   └── package.json
│
├── ai-service/
│   ├── app_ml.py
│   ├── ml_model.py
│   ├── requirements.txt
│   ├── fake_news_model.pkl    # Created on first run
│   ├── tfidf_vectorizer.pkl   # Created on first run
│   └── ml_knowledge.db        # Created on first run
│
├── README.md
├── SETUP.md
├── start.bat
└── start.sh
```

## Next Steps

1. ✅ Test with different news articles
2. ✅ Check the statistics at http://localhost:8000/stats
3. ✅ Explore the API documentation
4. ✅ Customize the training data in `ml_model.py`

## Need Help?

- Check the main README.md for more information
- Review the API documentation in docs/API.md
- Check the architecture guide in docs/ARCHITECTURE.md

## Development Tips

### Hot Reload

- **Frontend**: Automatically reloads on file changes
- **Backend**: Restart manually or use `nodemon`
- **ML Service**: Restart manually

### Debugging

**Frontend:**
- Open browser DevTools (F12)
- Check Console tab for errors

**Backend:**
- Check terminal output
- Add `console.log()` statements

**ML Service:**
- Check terminal output
- Logs show in console with INFO level

## Production Deployment

For production deployment:

1. Build frontend: `cd frontend && npm run build`
2. Use production ASGI server for Python
3. Set up proper environment variables
4. Use PostgreSQL instead of SQLite
5. Add authentication and rate limiting

---

**You're all set! Start detecting fake news! 🚀**
