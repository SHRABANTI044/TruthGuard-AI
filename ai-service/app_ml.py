from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Optional, List
import logging
import sqlite3
import hashlib
from datetime import datetime
from ml_model import ml_model
import base64
from PIL import Image
import io
try:
    import pytesseract  # type: ignore
    import cv2  # type: ignore
    import numpy as np  # type: ignore
    # Set Tesseract path (default installation path)
    pytesseract.pytesseract.tesseract_cmd = r'C:\Program Files\Tesseract-OCR\tesseract.exe'
    # Check if Tesseract binary is available
    pytesseract.get_tesseract_version()
    OCR_AVAILABLE = True
except (ImportError, Exception) as e:
    OCR_AVAILABLE = False
    print(f"Warning: OCR not available. {e}")

app = FastAPI(title="ML-Based Fake News Detection System")

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class TextAnalysisRequest(BaseModel):
    text: str
    language: str = "en"
    platform: str = "unknown"

class AnalysisResponse(BaseModel):
    verdict: str
    confidence: float
    explanation: str
    detectedLanguage: Optional[str] = None
    sources: Optional[List[str]] = None
    verification_method: Optional[str] = None
    social_platform: Optional[str] = None
    model_type: str = "machine_learning"
    extractedText: Optional[str] = None

# ==================== DATABASE ====================
class SimpleDB:
    def __init__(self):
        self.db_path = "ml_knowledge.db"
        self.init_database()
    
    def init_database(self):
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS claims (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                claim_hash TEXT UNIQUE,
                original_text TEXT,
                verdict TEXT,
                confidence REAL,
                explanation TEXT,
                timestamp DATETIME,
                model_type TEXT
            )
        ''')
        conn.commit()
        conn.close()
    
    def get_claim_hash(self, text: str) -> str:
        return hashlib.md5(text.lower().strip().encode()).hexdigest()
    
    def store_claim(self, text: str, verdict: str, confidence: float, explanation: str):
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        claim_hash = self.get_claim_hash(text)
        
        try:
            cursor.execute('''
                INSERT INTO claims (claim_hash, original_text, verdict, confidence, explanation, timestamp, model_type)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            ''', (claim_hash, text, verdict, confidence, explanation, datetime.now(), 'ML'))
            conn.commit()
        except sqlite3.IntegrityError:
            pass  # Already exists
        conn.close()
    
    def get_stats(self):
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        cursor.execute('SELECT COUNT(*) FROM claims')
        total = cursor.fetchone()[0]
        
        cursor.execute('SELECT verdict, COUNT(*) FROM claims GROUP BY verdict')
        breakdown = dict(cursor.fetchall())
        
        conn.close()
        return {"total": total, "breakdown": breakdown}

db = SimpleDB()

# ==================== API ENDPOINTS ====================
@app.get("/")
async def root():
    return {
        "message": "ML-Based Fake News Detection System",
        "status": "healthy",
        "model": "TF-IDF + Logistic Regression",
        "version": "ml-1.0"
    }

@app.get("/health")
async def health():
    return {
        "status": "healthy",
        "service": "running",
        "model_trained": ml_model.is_trained,
        "model_type": "Machine Learning"
    }

@app.post("/analyze-text", response_model=AnalysisResponse)
async def analyze_text(request: TextAnalysisRequest):
    try:
        text = request.text.strip()
        if not text:
            raise HTTPException(status_code=400, detail="Text cannot be empty")
        
        logger.info(f"ML Analysis: {text[:50]}...")
        
        # Use ML model for prediction
        verdict, confidence, explanation = ml_model.predict(text)
        
        # Store in database
        db.store_claim(text, verdict, confidence, explanation)
        
        return AnalysisResponse(
            verdict=verdict,
            confidence=round(confidence, 1),
            explanation=explanation,
            detectedLanguage=request.language,
            verification_method="machine_learning",
            social_platform=request.platform,
            model_type="TF-IDF + Logistic Regression"
        )
    
    except Exception as e:
        logger.error(f"ML analysis error: {e}")
        return AnalysisResponse(
            verdict="error",
            confidence=0.0,
            explanation=f"Analysis failed: {str(e)}",
            detectedLanguage="en",
            model_type="error"
        )

@app.get("/stats")
async def get_stats():
    """Get system statistics"""
    try:
        stats = db.get_stats()
        return {
            "total_claims_analyzed": stats["total"],
            "verdict_breakdown": stats["breakdown"],
            "model_type": "Machine Learning (TF-IDF + Logistic Regression)",
            "model_trained": ml_model.is_trained
        }
    except Exception as e:
        return {"error": str(e)}

@app.post("/analyze-image")
async def analyze_image(request: dict):
    """Analyze image for fake news content"""
    try:
        if not OCR_AVAILABLE:
            return AnalysisResponse(
                verdict="unsupported",
                confidence=0.0,
                explanation="Image analysis requires Tesseract OCR to be installed. Please download and install Tesseract from https://github.com/UB-Mannheim/tesseract/wiki and restart the services.",
                detectedLanguage="en",
                model_type="ocr_unavailable"
            )

        image = request.get("image", "")
        language = request.get("language", "auto")

        if not image:
            raise HTTPException(status_code=400, detail="Image data is required")

        # Decode base64 image
        image_data = base64.b64decode(image)
        image = Image.open(io.BytesIO(image_data))

        # Convert to RGB if necessary
        if image.mode != 'RGB':
            image = image.convert('RGB')

        # Convert to numpy array for OpenCV
        image_np = np.array(image)

        # Preprocess image for better OCR
        gray = cv2.cvtColor(image_np, cv2.COLOR_RGB2GRAY)
        # Apply threshold to get better contrast
        _, thresh = cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)

        # Extract text using Tesseract
        extracted_text = pytesseract.image_to_string(thresh, lang='eng').strip()

        if not extracted_text:
            return AnalysisResponse(
                verdict="error",
                confidence=0.0,
                explanation="No text could be extracted from the image. Please ensure the image contains readable text.",
                detectedLanguage="en",
                model_type="ocr_error"
            )

        logger.info(f"Extracted text: {extracted_text[:100]}...")

        # Analyze the extracted text
        verdict, confidence, explanation = ml_model.predict(extracted_text)

        # Store in database
        db.store_claim(extracted_text, verdict, confidence, explanation)

        return AnalysisResponse(
            verdict=verdict,
            confidence=round(confidence, 1),
            explanation=explanation,
            detectedLanguage="en",
            extractedText=extracted_text,
            verification_method="machine_learning_ocr",
            social_platform="image",
            model_type="TF-IDF + Logistic Regression + OCR"
        )

    except Exception as e:
        logger.error(f"Image analysis error: {e}")
        return AnalysisResponse(
            verdict="error",
            confidence=0.0,
            explanation=f"Image analysis failed: {str(e)}",
            detectedLanguage="en",
            model_type="error"
        )

@app.post("/retrain")
async def retrain_model():
    """Retrain the ML model with default data"""
    try:
        ml_model.train_with_default_data()
        return {
            "status": "success",
            "message": "Model retrained successfully",
            "model_trained": ml_model.is_trained
        }
    except Exception as e:
        return {"status": "error", "message": str(e)}

if __name__ == "__main__":
    import uvicorn
    print("🤖 Starting ML-Based Fake News Detection System")
    print("Model: TF-IDF + Logistic Regression")
    print("Service available at: http://localhost:8000")
    uvicorn.run(app, host="0.0.0.0", port=8000)
