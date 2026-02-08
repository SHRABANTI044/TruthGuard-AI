# System Architecture

## Overview
The fake news detector follows a microservices architecture with three main components:

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Frontend  │───▶│   Backend   │───▶│ AI Service  │───▶│  Database   │
│  (React)    │    │  (Node.js)  │    │  (Python)   │    │ (MongoDB)   │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
```

## Components

### 1. Frontend (React.js)
- **Purpose**: User interface for text/image input and result display
- **Port**: 3000
- **Key Features**:
  - Text input form
  - Image upload with preview
  - Language selection
  - Result visualization with color coding
  - Responsive design with Tailwind CSS

### 2. Backend (Node.js + Express)
- **Purpose**: API gateway and business logic
- **Port**: 5000
- **Key Features**:
  - RESTful API endpoints
  - File upload handling (multer)
  - Database operations
  - Error handling and validation
  - CORS configuration

### 3. AI Service (Python + FastAPI)
- **Purpose**: NLP processing and fake news detection
- **Port**: 8000
- **Key Features**:
  - OCR text extraction (Tesseract)
  - Language detection (langdetect)
  - Content analysis (spaCy)
  - Fake news scoring algorithm
  - Base64 image processing

### 4. Database (MongoDB)
- **Purpose**: Store analysis results and history
- **Collections**:
  - `analyses`: Store all analysis results with timestamps

## Data Flow

### Text Analysis Flow
1. User enters text in frontend
2. Frontend sends POST to `/api/analyze-text`
3. Backend validates and forwards to AI service
4. AI service detects language and analyzes content
5. Result stored in MongoDB
6. Response sent back to frontend

### Image Analysis Flow
1. User uploads image in frontend
2. Frontend sends multipart POST to `/api/analyze-image`
3. Backend processes file and converts to base64
4. AI service extracts text using OCR
5. Extracted text analyzed for fake news indicators
6. Result stored and returned

## AI Algorithm

### Simple Scoring System
The AI uses a rule-based approach with weighted scoring:

1. **Sensational Language Detection** (+30 points)
   - Keywords like "shocking", "unbelievable", "secret"
   - Language-specific indicators

2. **Writing Pattern Analysis** (+20-25 points)
   - Excessive exclamation marks
   - High ratio of capital letters
   - Very short messages

3. **Reliability Indicators** (-20 points)
   - Presence of "according to", "study shows"
   - Official source mentions

4. **Final Verdict**:
   - Score ≥50: Fake (60-85% confidence)
   - Score 25-49: Suspicious (50-75% confidence)
   - Score <25: Real (60-80% confidence)

## Scalability Considerations

### Current Limitations
- Single-threaded AI processing
- In-memory language models
- Simple rule-based detection

### Future Improvements
- Machine learning models
- Distributed processing
- Caching layer
- Load balancing
- Real-time fact-checking APIs