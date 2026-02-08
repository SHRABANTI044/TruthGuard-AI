const express = require('express');
const cors = require('cors');
const multer = require('multer');
const axios = require('axios');
// const mongoose = require('mongoose'); // Commented out for now
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// File upload configuration
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// MongoDB connection - commented out for now
// mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/fakenews', {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// });

// Analysis result schema - commented out for now
// const AnalysisSchema = new mongoose.Schema({
//   text: String,
//   language: String,
//   verdict: String,
//   confidence: Number,
//   explanation: String,
//   timestamp: { type: Date, default: Date.now }
// });

// const Analysis = mongoose.model('Analysis', AnalysisSchema);

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Backend is running' });
});

app.post('/api/analyze-text', async (req, res) => {
  try {
    const { text, language } = req.body;
    
    if (!text || !text.trim()) {
      return res.status(400).json({ error: 'Text is required' });
    }

    console.log('Analyzing text:', text.substring(0, 50) + '...');

    // Call AI service
    const aiResponse = await axios.post('http://localhost:8000/analyze-text', {
      text: text.trim(),
      language: language || 'auto'
    });

    const result = aiResponse.data;
    console.log('AI service response:', result);

    // Save to database - commented out for now
    // const analysis = new Analysis({
    //   text: text.trim(),
    //   language: result.detectedLanguage || language,
    //   verdict: result.verdict,
    //   confidence: result.confidence,
    //   explanation: result.explanation
    // });
    // await analysis.save();

    res.json(result);
  } catch (error) {
    console.error('Error in text analysis:', error.message);
    res.status(500).json({ 
      error: 'Analysis failed', 
      message: error.response?.data?.detail || error.message 
    });
  }
});

app.post('/api/analyze-image', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Image file is required' });
    }

    const { language } = req.body;

    // Convert buffer to base64
    const imageBase64 = req.file.buffer.toString('base64');

    console.log('Analyzing image...');

    // Call AI service
    const aiResponse = await axios.post('http://localhost:8000/analyze-image', {
      image: imageBase64,
      language: language || 'auto'
    });

    const result = aiResponse.data;
    console.log('AI service response:', result);

    // Save to database - commented out for now
    // const analysis = new Analysis({
    //   text: result.extractedText,
    //   language: result.detectedLanguage || language,
    //   verdict: result.verdict,
    //   confidence: result.confidence,
    //   explanation: result.explanation
    // });
    // await analysis.save();

    res.json(result);
  } catch (error) {
    console.error('Error in image analysis:', error.message);
    res.status(500).json({ 
      error: 'Analysis failed', 
      message: error.response?.data?.detail || error.message 
    });
  }
});

app.get('/api/history', async (req, res) => {
  try {
    // Return empty array for now
    res.json([]);
  } catch (error) {
    console.error('Error fetching history:', error);
    res.status(500).json({ error: 'Failed to fetch history' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
});