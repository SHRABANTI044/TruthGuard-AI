import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [inputText, setInputText] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [language] = useState('en');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState(null);

  // Fetch stats on component mount
  React.useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/stats');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleTextSubmit = async () => {
    if (!inputText.trim()) return;
    
    setLoading(true);
    setResult(null);
    
    const startTime = Date.now();
    
    try {
      const response = await axios.post('/api/analyze-text', {
        text: inputText,
        language: language,
        platform: 'web',
        enable_realtime: true
      }, {
        timeout: 15000
      });
      
      const endTime = Date.now();
      const processingTime = endTime - startTime;
      
      setResult({
        ...response.data,
        processingTime: `${processingTime}ms`
      });
      
      // Refresh stats after analysis
      fetchStats();
    } catch (error) {
      console.error('Error analyzing text:', error);
      setResult({
        verdict: 'error',
        confidence: 0,
        explanation: 'Analysis failed. Please try again.',
        error: true
      });
    }
    setLoading(false);
  };

  const handleImageSubmit = async () => {
    if (!selectedFile) return;
    
    const formData = new FormData();
    formData.append('image', selectedFile);
    formData.append('language', language);
    
    setLoading(true);
    setResult(null);
    
    const startTime = Date.now();
    
    try {
      const response = await axios.post('/api/analyze-image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 30000
      });
      
      const endTime = Date.now();
      const processingTime = endTime - startTime;
      
      setResult({
        ...response.data,
        processingTime: `${processingTime}ms`
      });
      
      fetchStats();
    } catch (error) {
      console.error('Error analyzing image:', error);
      setResult({
        verdict: 'error',
        confidence: 0,
        explanation: 'Image analysis failed. Please try again.',
        error: true
      });
    }
    setLoading(false);
  };

  const getResultColor = (verdict) => {
    switch(verdict?.toLowerCase()) {
      case 'real': return 'text-real';
      case 'fake': return 'text-fake';
      case 'suspicious': return 'text-suspicious';
      default: return 'text-gray-600';
    }
  };

  const getResultBgColor = (verdict) => {
    switch(verdict?.toLowerCase()) {
      case 'real': return 'bg-green-50 border-green-200';
      case 'fake': return 'bg-red-50 border-red-200';
      case 'suspicious': return 'bg-yellow-50 border-yellow-200';
      default: return 'bg-gray-50 border-gray-200';
    }
  };

  const clearInput = () => {
    setInputText('');
    setSelectedFile(null);
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary via-accent to-primary-light shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <span className="text-2xl">🔍</span>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Fake News Detector</h1>
                <p className="text-sm text-white opacity-90">ML-powered news verification</p>
              </div>
            </div>
            
            {/* Stats Badge */}
            {stats && (
              <div className="hidden md:flex items-center gap-4 bg-white bg-opacity-20 rounded-lg px-4 py-2">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">{stats.total_claims_analyzed || 0}</div>
                  <div className="text-xs text-white opacity-80">Analyzed</div>
                </div>
                <div className="w-px h-10 bg-white opacity-30"></div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">{stats.verdict_breakdown?.fake || 0}</div>
                  <div className="text-xs text-white opacity-80">Fake</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">{stats.verdict_breakdown?.real || 0}</div>
                  <div className="text-xs text-white opacity-80">Real</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Input Section */}
          <div className="lg:col-span-2">
            <div className="bg-surface rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold mb-4 text-text flex items-center gap-2">
                <span>📝</span> Input News
              </h2>

              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste your news text here to verify if it's real or fake..."
                className="w-full h-40 p-4 border-2 border-gray-200 rounded-lg resize-none mb-4 focus:border-primary focus:outline-none transition-colors"
              />

              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center mb-4 hover:border-primary transition-colors">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setSelectedFile(e.target.files[0])}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <div className="text-4xl mb-2">📷</div>
                  <div className="text-gray-600">
                    {selectedFile ? (
                      <span className="text-primary font-medium">{selectedFile.name}</span>
                    ) : (
                      'Click to upload image (optional)'
                    )}
                  </div>
                  <div className="text-xs text-gray-400 mt-1">Supports JPG, PNG, WebP</div>
                </label>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleTextSubmit}
                  disabled={loading || !inputText.trim()}
                  className="flex-1 bg-primary text-white py-3 px-6 rounded-lg hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 font-medium shadow-md"
                >
                  {loading ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Analyzing...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2">
                      <span>🔍</span> Analyze Text
                    </div>
                  )}
                </button>
                
                <button
                  onClick={handleImageSubmit}
                  disabled={loading || !selectedFile}
                  className="flex-1 bg-accent text-white py-3 px-6 rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 font-medium shadow-md"
                >
                  {loading ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Processing...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2">
                      <span>📷</span> Analyze Image
                    </div>
                  )}
                </button>
                
                <button
                  onClick={clearInput}
                  className="px-6 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  title="Clear"
                >
                  🗑️
                </button>
              </div>
            </div>
          </div>

          {/* Info Panel */}
          <div className="space-y-6">
            {/* Legend */}
            <div className="bg-surface rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold mb-4 text-text">Legend</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-real rounded-full"></div>
                  <span className="text-sm">Real - Verified news</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-fake rounded-full"></div>
                  <span className="text-sm">Fake - Misinformation</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-suspicious rounded-full"></div>
                  <span className="text-sm">Suspicious - Needs verification</span>
                </div>
              </div>
            </div>

            {/* Quick Tips */}
            <div className="bg-surface rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold mb-4 text-text">💡 Quick Tips</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Paste full article for better accuracy</li>
                <li>• Check multiple sources</li>
                <li>• Look for official sources</li>
                <li>• Verify dates and facts</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Results Section */}
        {result && (
          <div className="mt-6">
            <div className={`rounded-xl shadow-lg p-6 border-2 ${getResultBgColor(result.verdict)}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-text flex items-center gap-2">
                  {result.verdict === 'fake' && '❌'}
                  {result.verdict === 'real' && '✅'}
                  {result.verdict === 'suspicious' && '⚠️'}
                  Analysis Result
                </h3>
                {result.processingTime && (
                  <span className="text-sm text-gray-500 bg-white px-3 py-1 rounded-full">
                    ⚡ {result.processingTime}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Verdict */}
                <div>
                  <div className="text-sm text-gray-600 mb-1">Verdict</div>
                  <div className={`text-4xl font-bold ${getResultColor(result.verdict)}`}>
                    {result.error ? 'ERROR' : result.verdict?.toUpperCase()}
                  </div>
                </div>

                {/* Confidence */}
                {!result.error && (
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Confidence Score</div>
                    <div className="text-4xl font-bold text-text">{result.confidence}%</div>
                    <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
                      <div 
                        className={`h-3 rounded-full transition-all ${
                          result.verdict === 'fake' ? 'bg-fake' : 
                          result.verdict === 'real' ? 'bg-real' : 'bg-suspicious'
                        }`}
                        style={{ width: `${result.confidence}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>

              {/* Explanation */}
              <div className="mt-6 p-4 bg-white rounded-lg">
                <div className="text-sm font-medium text-gray-700 mb-2">📊 Analysis</div>
                <p className="text-gray-800">{result.explanation}</p>
              </div>

              {/* Model Info */}
              {result.model_type && (
                <div className="mt-4 text-xs text-gray-500 flex items-center gap-2">
                  <span>🤖</span>
                  <span>Model: {result.model_type}</span>
                  <span>•</span>
                  <span>Method: {result.verification_method}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 py-6 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-600">
          <p>Powered by Machine Learning (TF-IDF + Logistic Regression)</p>
          <p className="mt-1">Built with React, Node.js, and Python</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
