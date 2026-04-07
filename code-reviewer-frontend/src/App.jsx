import { useState } from "react";
import "./index.css";

function App() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("javascript");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);

  const handleReviewCode = async () => {
    if (!code.trim()) return;

    setLoading(true);
    setResults(null);

    try {
      console.log("Sending request to backend...", { code, language });
      const response = await fetch("http://127.0.0.1:8000/review", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code,
          language,
        }),
      });

      const data = await response.json();
      console.log("Received response from backend:", data);

      if (!response.ok) {
        throw new Error(data.error || `HTTP error! status: ${response.status}`);
      }
      if (data.error) {
        throw new Error(data.error);
      }

      setResults({
        issues: data.analysis || "No issues found",
        suggestions: data.improvements || "No suggestions",
        optimizedCode: data.fixed_code || "No optimized code",
      });
    } catch (error) {
      console.error("Fetch Error:", error);
      setResults({
        issues: "❌ Error occurred",
        suggestions: `👉 ${error.message}`,
        optimizedCode: "",
      });
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-black text-white font-sans">
      
      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-8 py-5 border-b border-slate-700/40 backdrop-blur">
        <h1 className="text-2xl font-bold tracking-wide text-white">
          🚀 AI Code Reviewer
        </h1>
        <span className="text-sm text-slate-400">Smart Debugging Tool</span>
      </nav>

      {/* MAIN */}
      <div className="flex flex-col lg:flex-row p-6 gap-6 max-w-[1600px] mx-auto">

        {/* LEFT PANEL */}
        <div className="lg:w-1/2 flex flex-col gap-4">

          <div className="flex justify-between items-center">
            <h2 className="text-lg text-slate-300">Source Code</h2>

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-slate-800 border border-slate-600 px-3 py-2 rounded-md text-sm"
            >
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="cpp">C++</option>
              <option value="java">Java</option>
            </select>
          </div>

          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Paste your code here..."
            className="h-[400px] bg-slate-900 border border-slate-700 rounded-xl p-4 font-mono text-sm outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={handleReviewCode}
            className="bg-blue-500 hover:bg-blue-600 transition px-5 py-3 rounded-xl font-medium shadow-lg"
          >
            {loading ? "Analyzing..." : "Review Code"}
          </button>

        </div>

        {/* RIGHT PANEL */}
        <div className="lg:w-1/2 flex flex-col gap-5">

          {!results && !loading && (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-500 border border-dashed border-slate-700 rounded-xl p-8">
              <p className="text-lg">✨ Ready for AI Review</p>
              <p className="text-sm mt-2">
                Paste your code and click Review
              </p>
            </div>
          )}

          {loading && (
            <div className="text-center text-blue-400 text-lg animate-pulse">
              🤖 AI is analyzing your code...
            </div>
          )}

          {results && (
            <>
              {/* Issues */}
              <div className="bg-slate-800 rounded-xl p-4 shadow-lg">
                <h3 className="text-red-400 font-semibold mb-2">⚠ Issues</h3>
                <pre className="text-sm whitespace-pre-wrap">{results.issues}</pre>
              </div>

              {/* Suggestions */}
              <div className="bg-slate-800 rounded-xl p-4 shadow-lg">
                <h3 className="text-yellow-400 font-semibold mb-2">💡 Suggestions</h3>
                <pre className="text-sm whitespace-pre-wrap">{results.suggestions}</pre>
              </div>

              {/* Optimized Code */}
              <div className="bg-slate-900 rounded-xl p-4 shadow-lg border border-slate-700">
                <h3 className="text-green-400 font-semibold mb-2">✅ Optimized Code</h3>
                <pre className="text-sm overflow-auto">{results.optimizedCode}</pre>
              </div>
            </>
          )}

        </div>
      </div>

      {/* FOOTER */}
      <footer className="text-center text-xs text-slate-500 py-4 border-t border-slate-800">
        AI Code Reviewer • Built with ❤️
      </footer>

    </div>
  );
}

export default App;