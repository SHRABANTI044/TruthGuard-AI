# Setup Guide

## Prerequisites
- Node.js (v16 or higher)
- Python (v3.8 or higher)
- MongoDB
- Tesseract OCR

## Installation Steps

### 1. Install Tesseract OCR
**Windows:**
- Download from: https://github.com/UB-Mannheim/tesseract/wiki
- Add to PATH

**Linux:**
```bash
sudo apt-get install tesseract-ocr
```

**macOS:**
```bash
brew install tesseract
```

### 2. Install MongoDB
- Download from: https://www.mongodb.com/try/download/community
- Start MongoDB service

### 3. Clone and Setup Project
```bash
git clone <your-repo>
cd fake-news-detector
npm run install:all
```

### 4. Setup AI Service
```bash
cd ai-service
python setup.py
```

### 5. Environment Configuration
```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI
```

### 6. Run the Application
```bash
# From project root
npm run dev
```

This will start:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- AI Service: http://localhost:8000

## Testing the Setup

1. Open http://localhost:3000
2. Try analyzing some text
3. Upload an image with text
4. Check the results

## Troubleshooting

**OCR not working:**
- Ensure Tesseract is installed and in PATH
- Try: `tesseract --version`

**Language detection issues:**
- Install additional spaCy models if needed
- Check language support in langdetect

**MongoDB connection:**
- Ensure MongoDB is running
- Check connection string in .env