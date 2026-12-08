import React, { useState, useEffect } from 'react';
import InputForm from './components/InputForm';
import ResultDashboard from './components/ResultDashboard';

function App() {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // LocalStorage se data load karna
  useEffect(() => {
    const savedData = localStorage.getItem('briefReadyData');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setInputText(parsed.inputText || '');
        setResult(parsed.result || null);
      } catch (e) {
        console.error("Failed to parse local storage data");
      }
    }
  }, []);

  // Data ko LocalStorage mein save karna
  useEffect(() => {
    if (inputText || result) {
      localStorage.setItem('briefReadyData', JSON.stringify({ inputText, result }));
    }
  }, [inputText, result]);

  const handleAnalyze = async () => {
    if (!inputText.trim()) {
      setError('Please paste a project request first.');
      return;
    }
    
    setLoading(true);
    setError('');
    setResult(null);
    
    // 60 second ka timeout taaki Render jagne ka time le sake
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 60000); 

    try {
      // CORS PROXY BYPASS LOGIC
      const backendUrl = 'https://briefready-api-gq65.onrender.com/api/analyze';
      const proxyUrl = `https://corsproxy.io/?url=${encodeURIComponent(backendUrl)}`;
      
      const response = await fetch(proxyUrl, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ request: inputText }),
        signal: controller.signal 
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();
      
      // Agar AI ne error diya ho toh handle karo
      if (data.error) {
        throw new Error(data.error);
      }

      setResult(data);

    } catch (err) {
      if (err.name === 'AbortError') {
        setError('Backend is taking too long to wake up. Please try again.');
      } else {
        setError(err.message || 'Network error. Please wait 30 seconds and try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#030303] selection:bg-green-500/30">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-green-500 opacity-20 blur-[100px]"></div>
      <div className="absolute right-0 bottom-0 -z-10 h-[310px] w-[310px] rounded-full bg-emerald-600 opacity-20 blur-[100px]"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-20 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="text-center mb-16 animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-300 text-sm font-medium mb-8 backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
            BriefReady v1.0
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
            Vague requests, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">crystal clear briefs.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Paste a messy project request. Our AI extracts confirmed facts, flags unclear terms, and generates a ready-to-send brief.
          </p>
        </header>

        {/* Input Form */}
        <InputForm 
          inputText={inputText} 
          setInputText={setInputText} 
          onAnalyze={handleAnalyze} 
          loading={loading} 
          error={error} 
        />

        {/* Result Dashboard */}
        {result && (
          <div className="mt-16 animate-fade-up">
            <ResultDashboard data={result} originalText={inputText} />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;