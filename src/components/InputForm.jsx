export default function InputForm({ inputText, setInputText, onAnalyze, loading, error }) {
  return (
    <div className="max-w-3xl mx-auto relative group animate-fade-up" style={{ animationDelay: '0.1s' }}>
      {/* Glow Effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
      
      <div className="relative bg-[#0a0a0a] border border-white/10 p-2 rounded-2xl shadow-2xl backdrop-blur-xl">
        <textarea
          className="w-full h-40 bg-transparent text-gray-100 p-6 rounded-xl focus:outline-none resize-none placeholder:text-gray-600 text-lg transition-all"
          placeholder="Paste your project request here... (e.g., 'I need a modern e-commerce site with Stripe integration ASAP')"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          disabled={loading}
        />
        
        <div className="flex justify-between items-center px-4 pb-3 pt-2">
          <span className="text-red-400 text-sm font-medium">{error}</span>
          
          <button 
            onClick={onAnalyze}
            disabled={loading}
            className="relative inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-black transition-all duration-200 bg-green-500 rounded-xl hover:bg-green-400 hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] disabled:opacity-50 disabled:cursor-not-allowed group/btn"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4 text-black" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                Generate Brief
                <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}