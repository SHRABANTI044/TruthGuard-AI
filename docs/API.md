# API Documentation

## Backend API (Port 5000)

### Health Check
```
GET /api/health
```
Returns server status.

### Analyze Text
```
POST /api/analyze-text
Content-Type: application/json

{
  "text": "News content to analyze",
  "language": "auto" // or specific language code
}
```

**Response:**
```json
{
  "verdict": "fake|real|suspicious",
  "confidence": 75.5,
  "explanation": "Reason for the verdict",
  "detectedLanguage": "en"
}
```

### Analyze Image
```
POST /api/analyze-image
Content-Type: multipart/form-data

image: [file]
language: auto
```

**Response:**
```json
{
  "verdict": "fake|real|suspicious",
  "confidence": 75.5,
  "explanation": "Reason for the verdict",
  "detectedLanguage": "en",
  "extractedText": "Text extracted from image"
}
```

### Get Analysis History
```
GET /api/history
```
Returns last 50 analyses.

## AI Service API (Port 8000)

### Analyze Text
```
POST /analyze-text
Content-Type: application/json

{
  "text": "Content to analyze",
  "language": "auto"
}
```

### Analyze Image
```
POST /analyze-image
Content-Type: application/json

{
  "image": "base64_encoded_image",
  "language": "auto"
}
```

## Supported Languages
- English (en)
- Hindi (hi) - हिंदी
- Bengali (bn) - বাংলা
- Auto-detection (auto)