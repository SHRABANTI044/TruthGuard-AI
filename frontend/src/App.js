import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [inputText, setInputText] = useState('');
  const [language] = useState('en'); // English only
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const textareaRef = useRef(null);

  useEffect(() => {
    // Focus the textarea when component mounts
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  }, []);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      // Ctrl+Enter or Cmd+Enter to submit text
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && inputText.trim()) {
        handleTextSubmit();
      }
      // Escape to clear inputs
      if (e.key === 'Escape') {
        setInputText('');
        setResult(null);
        if (textareaRef.current) {
          textareaRef.current.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [inputText]);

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



  return (
    <div className="min-h-screen py-4 flex items-center justify-center">
      <div className="max-w-2xl w-full px-4">
        <div className="bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 rounded-2xl shadow-2xl p-4 mb-4 text-white border border-purple-500/20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-4">
              <div className="relative">
                <img src="/assets/logo.svg" alt="logo" className="h-12 w-12 drop-shadow-lg" />
                <div className="absolute -inset-2 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full blur opacity-30"></div>
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-300 via-purple-300 to-pink-300 bg-clip-text text-transparent glitch">
                  TruthGuard AI
                </h1>
                <p className="text-cyan-200 text-sm font-medium">Advanced Truth Verification System</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 text-xs rounded-full border border-cyan-400/30">AI-Powered</span>
                  <span className="px-2 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full border border-purple-400/30">Real-time</span>
                  <span className="px-2 py-1 bg-pink-500/20 text-pink-300 text-xs rounded-full border border-pink-400/30">99% Accurate</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        <div className="bg-slate-900/80 backdrop-blur-sm rounded-xl shadow-2xl p-4 space-y-4 border border-slate-700/50">
          <div>
            <h3 className="text-xl font-bold mb-4 text-cyan-300 flex items-center gap-2">
              <span className="text-purple-400">⌨</span>
              Input Terminal
              <span className="text-xs text-slate-400 font-mono ml-2">(Ctrl+Enter to submit, Esc to clear)</span>
            </h3>

            <textarea
              ref={textareaRef}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="> Enter news text for analysis..."
              className="w-full h-24 p-3 bg-slate-800/50 border border-slate-600 rounded-lg resize-none mb-3 text-white placeholder-slate-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 font-mono text-sm pointer-events-auto"
              autoFocus
            />

            <div className="flex gap-4">
              <button
                onClick={handleTextSubmit}
                disabled={loading || !inputText.trim()}
                className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white py-3 px-6 rounded-lg font-bold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed btn-pulse neon-glow"
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                    <span className="font-mono">ANALYZING...</span>
                  </div>
                ) : (
                  <span className="flex items-center gap-2">
                    <span>🔍</span>
                    <span className="font-mono">SCAN TEXT</span>
                  </span>
                )}
              </button>
            </div>
          </div>

          {result && (
            <div className="border-t border-slate-600 pt-6">
            <h3 className="text-xl font-bold mb-4 text-cyan-300 flex items-center gap-2">
              <span className="text-purple-400">📊</span>
              Analysis Result
            </h3>
            <div className="space-y-4 bg-slate-800/30 p-4 rounded-lg border border-slate-600/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-cyan-300">VERDICT:</span>
                  <span className={`text-lg font-bold font-mono px-3 py-1 rounded ${
                    result.error
                      ? 'bg-red-500/20 text-red-300 border border-red-400/30'
                      : result.verdict?.toLowerCase() === 'real'
                        ? 'bg-green-500/20 text-green-300 border border-green-400/30'
                        : 'bg-red-500/20 text-red-300 border border-red-400/30'
                  }`}>
                    {result.error ? 'ERROR' : result.verdict?.toUpperCase()}
                  </span>
                </div>
                {result.processingTime && (
                  <span className="text-sm text-slate-400 font-mono">
                    Processed in {result.processingTime}
                  </span>
                )}
              </div>
              {!result.error && (
                <div>
                  <span className="font-mono text-cyan-300">CONFIDENCE:</span>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-lg font-bold text-white">{result.confidence}%</span>
                    <div className="flex-1 bg-slate-700 rounded-full h-3">
                      <div
                        className={`h-3 rounded-full transition-all duration-500 ${
                          result.verdict === 'fake' ? 'bg-gradient-to-r from-red-500 to-red-400' : 'bg-gradient-to-r from-green-500 to-green-400'
                        }`}
                        style={{ width: `${result.confidence}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}
              {result.detectedLanguage && (
                <div>
                  <span className="font-mono text-cyan-300">LANGUAGE:</span>
                  <span className="text-slate-300 ml-2 font-mono">{result.detectedLanguage}</span>
                </div>
              )}
              {result.extractedText && (
                <div>
                  <span className="font-mono text-cyan-300">EXTRACTED TEXT:</span>
                  <p className="mt-2 p-3 bg-slate-700/50 rounded border border-slate-600 text-slate-200 font-mono text-sm">{result.extractedText}</p>
                </div>
              )}
              <div>
                <span className="font-mono text-cyan-300">EXPLANATION:</span>
                <p className="mt-2 p-3 bg-slate-700/50 rounded border border-slate-600 text-slate-200 font-mono text-sm">{result.explanation}</p>
              </div>

            </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
