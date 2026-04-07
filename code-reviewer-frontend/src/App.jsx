import { useState } from 'react';
import './index.css';

function App() {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);

  const handleReviewCode = async () => {
    if (!code.trim()) return;
    setLoading(true);
    setResults(null);

    // Simulate API call for code review
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock results
      setResults({
        issues: [
          'Variable "data" is declared but never used.',
          'Missing error handling in async function.',
          'Magic number used on line 12. Consider defining a constant.'
        ],
        suggestions: [
          'Use let/const instead of var.',
          'Extract the nested logic into a separate helper function to improve readability.',
          'Add JSDoc comments to describe function parameters.'
        ],
        optimizedCode: `// Optimized version of your code\n\nconst fetchData = async () => {\n  try {\n    const response = await fetch('/api/data');\n    const result = await response.json();\n    return result;\n  } catch (error) {\n    console.error('Fetch failed', error);\n    throw error;\n  }\n};`
      });
    } catch (error) {
      console.error('Error reviewing code:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans flex flex-col">
      {/* Navbar */}
      <nav className="flex items-center px-6 py-4 bg-slate-900/80 backdrop-blur border-b border-slate-700/50 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-blue-500 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/20">
            A
          </div>
          <h1 className="text-xl font-semibold tracking-wide text-white">AI Code Reviewer</h1>
        </div>
      </nav>

      {/* Main Layout */}
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden max-w-[1600px] w-full mx-auto p-4 gap-6">
        
        {/* LEFT SIDE (60%) */}
        <section className="w-full lg:w-3/5 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium text-slate-300">Source Code</h2>
            <div className="flex items-center gap-3">
              <label htmlFor="language" className="sr-only">Select Language</label>
              <select
                id="language"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-slate-800 border border-slate-700 text-slate-300 text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block px-3 py-2 outline-none transition-colors"
              >
                <option value="javascript">JavaScript</option>
                <option value="python">Python</option>
                <option value="typescript">TypeScript</option>
                <option value="cpp">C++</option>
                <option value="java">Java</option>
              </select>
              
              <button
                onClick={handleReviewCode}
                disabled={loading || !code.trim()}
                className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 disabled:bg-slate-700 disabled:text-slate-400 disabled:cursor-not-allowed text-white px-5 py-2 rounded-md font-medium transition-all shadow-md active:scale-95"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white disabled:text-slate-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Analyzing code...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    Review Code
                  </>
                )}
              </button>
            </div>
          </div>
          
          <div className="flex-1 bg-slate-800 rounded-xl border border-slate-700/50 shadow-xl overflow-hidden shadow-black/20 flex flex-col group relative">
            <div className="h-10 bg-slate-800/80 border-b border-slate-700/50 flex items-center px-4 space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Paste your code here to begin review..."
              className="flex-1 w-full p-4 bg-slate-800 text-slate-300 font-mono text-sm outline-none resize-none placeholder-slate-600 focus:ring-1 inset-ring-blue-500/50 leading-relaxed"
              spellCheck="false"
            />
          </div>
        </section>

        {/* RIGHT SIDE (40%) */}
        <section className="w-full lg:w-2/5 flex flex-col gap-4 overflow-hidden">
          <h2 className="text-lg font-medium text-slate-300">Review Output</h2>
          
          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar flex flex-col gap-5 pb-6">
            
            {/* Initial State */}
            {!results && !loading && (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-slate-700/50 rounded-xl p-8 text-center bg-slate-800/20">
                <svg className="w-16 h-16 mb-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
                <p className="text-lg font-medium text-slate-400">Ready for Review</p>
                <p className="text-sm mt-2 max-w-[250px]">Paste your code on the left and click "Review Code" to get AI-powered insights.</p>
              </div>
            )}

            {/* Results */}
            {results && (
              <div className="flex flex-col gap-5 animate-fade-in-up">
                {/* Issues Card */}
                <div className="bg-slate-800 rounded-xl border border-slate-700/50 shadow-lg overflow-hidden flex flex-col">
                  <div className="px-4 py-3 border-b border-slate-700/50 bg-slate-800/80 flex items-center gap-2">
                    <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                    <h3 className="font-semibold text-slate-200">Issues Found</h3>
                    <span className="ml-auto bg-red-500/10 text-red-400 py-0.5 px-2 rounded-full text-xs font-bold">{results.issues.length}</span>
                  </div>
                  <div className="p-4 max-h-[250px] overflow-y-auto">
                    {results.issues.length > 0 ? (
                      <ul className="space-y-3">
                        {results.issues.map((issue, idx) => (
                          <li key={idx} className="flex gap-3 text-sm text-slate-300 items-start bg-slate-900/50 p-3 rounded-lg border border-red-500/10">
                            <span className="text-red-400 mt-0.5 mt-0">•</span>
                            <span>{issue}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-slate-500 italic">No major issues found.</p>
                    )}
                  </div>
                </div>

                {/* Suggestions Card */}
                <div className="bg-slate-800 rounded-xl border border-slate-700/50 shadow-lg overflow-hidden flex flex-col">
                  <div className="px-4 py-3 border-b border-slate-700/50 bg-slate-800/80 flex items-center gap-2">
                    <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>
                    <h3 className="font-semibold text-slate-200">Improvements</h3>
                  </div>
                  <div className="p-4 max-h-[250px] overflow-y-auto">
                    <ul className="space-y-3">
                        {results.suggestions.map((suggestion, idx) => (
                          <li key={idx} className="flex gap-3 text-sm text-slate-300 items-start bg-slate-900/50 p-3 rounded-lg border border-yellow-500/10">
                            <span className="text-yellow-400 mt-0.5">•</span>
                            <span>{suggestion}</span>
                          </li>
                        ))}
                    </ul>
                  </div>
                </div>

                {/* Optimized Code Card */}
                <div className="bg-slate-800 rounded-xl border border-slate-700/50 shadow-lg overflow-hidden flex flex-col flex-1 min-h-[300px]">
                  <div className="px-4 py-3 border-b border-slate-700/50 bg-slate-800/80 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
                      <h3 className="font-semibold text-slate-200">Optimized Code</h3>
                    </div>
                    <button 
                      className="text-xs flex items-center gap-1 text-slate-400 hover:text-white transition-colors bg-slate-700/50 hover:bg-slate-700 px-2.5 py-1 rounded"
                      onClick={() => navigator.clipboard.writeText(results.optimizedCode)}
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                      Copy
                    </button>
                  </div>
                  <div className="p-0 overflow-auto bg-slate-900/50 flex-1">
                    <pre className="p-4 text-sm text-slate-300 font-mono leading-relaxed">
                      <code>{results.optimizedCode}</code>
                    </pre>
                  </div>
                </div>
              </div>
            )}
            
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="py-4 text-center text-xs text-slate-500 border-t border-slate-800">
        <p>AI Code Reviewer MVP &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}

export default App;
