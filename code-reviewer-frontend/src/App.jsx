import { useState } from "react";

const languages = [
  { value: "javascript", label: "JavaScript" },
  { value: "python", label: "Python" },
  { value: "cpp", label: "C++" },
  { value: "java", label: "Java" },
  { value: "typescript", label: "TypeScript" },
];

function App() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("python");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleReviewCode = async () => {
    if (!code.trim()) {
      setError("Please enter code before reviewing.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("http://127.0.0.1:8002/review", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code: code.trim(),
          language,
        }),
      });

      const contentType = response.headers.get("content-type") || "";
      const data = contentType.includes("application/json")
        ? await response.json()
        : { error: await response.text() };

      if (!response.ok || data.error) {
        setError(data.error || `Review failed (${response.status})`);
      } else {
        setResult({
          analysis: data.analysis || "No analysis returned.",
          improvements: data.improvements || "No improvements returned.",
          fixed_code: data.fixed_code || "No fixed code returned.",
        });
      }
    } catch (err) {
      setError("Unable to reach backend at http://127.0.0.1:8002/review.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0d1117", color: "#c9d1d9", fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif", padding: "24px" }}>
      <style>{`
        .review-grid { display: grid; grid-template-columns: 1.55fr 1fr; gap: 24px; align-items: start; }
        .panel { background: #010409; border: 1px solid #30363d; border-radius: 18px; padding: 22px; }
        .section-title { margin: 0 0 12px; color: #58a6ff; font-size: 0.95rem; letter-spacing: 0.05em; text-transform: uppercase; }
        .panel-pre { margin: 0; white-space: pre-wrap; word-break: break-word; color: #c9d1d9; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace; font-size: 0.95rem; line-height: 1.6; }
        .control-input { width: 100%; border-radius: 12px; background: #0d1117; border: 1px solid #30363d; color: #c9d1d9; padding: 12px 14px; font-size: 0.95rem; }
        .button-primary { background: #238636; color: #f0f6fc; border: none; border-radius: 14px; padding: 14px 20px; font-size: 0.98rem; font-weight: 600; cursor: pointer; transition: background 0.2s ease; }
        .button-primary:hover:not(:disabled) { background: #2ea043; }
        .button-primary:disabled { background: #394b57; cursor: not-allowed; }
        .label-muted { color: #8b949e; font-size: 0.85rem; margin-bottom: 8px; display: inline-block; }
        .notice { background: #161b22; border: 1px solid #30363d; border-radius: 16px; padding: 18px; color: #8b949e; }
        @media (max-width: 980px) { .review-grid { grid-template-columns: 1fr; } }
      `}</style>

      <header style={{ maxWidth: "1400px", margin: "0 auto 28px", display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "20px" }}>
        <div>
          <p style={{ margin: 0, color: "#58a6ff", fontSize: "0.8rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>AI Code Reviewer</p>
          <h1 style={{ margin: "10px 0 0", fontSize: "clamp(2.2rem, 4vw, 3rem)", lineHeight: 1.05 }}>GitHub-style code review for AI-powered debugging</h1>
        </div>
        <div style={{ background: "#161b22", border: "1px solid #30363d", borderRadius: "18px", padding: "16px 20px", textAlign: "right" }}>
          <p style={{ margin: 0, color: "#8b949e", fontSize: "0.8rem" }}>Connected backend</p>
          <p style={{ margin: "8px 0 0", color: "#c9d1d9", fontWeight: 600 }}>127.0.0.1:8002</p>
        </div>
      </header>

      <main className="review-grid" style={{ maxWidth: "1400px", margin: "0 auto" }}>
        <section style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div className="panel">
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "16px", marginBottom: "18px" }}>
              <div style={{ display: "grid", gap: "10px", minWidth: "210px", flex: 1 }}>
                <span className="label-muted">Language</span>
                <select
                  className="control-input"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                >
                  {languages.map((item) => (
                    <option key={item.value} value={item.value} style={{ background: "#010409", color: "#c9d1d9" }}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>
              <button className="button-primary" type="button" onClick={handleReviewCode} disabled={loading}>
                {loading ? "Reviewing…" : "Review Code"}
              </button>
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Paste your source code here..."
              className="control-input"
              style={{ minHeight: "520px", resize: "vertical", fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace", fontSize: "0.95rem", lineHeight: 1.6 }}
            />
          </div>

          {error && (
            <div className="notice" style={{ borderColor: "#720026", color: "#ff7b72" }}>
              {error}
            </div>
          )}
        </section>

        <section style={{ display: "grid", gap: "18px" }}>
          <div className="panel">
            <p className="section-title">Analysis</p>
            <pre className="panel-pre">{result?.analysis || "Analysis will appear here after review."}</pre>
          </div>
          <div className="panel">
            <p className="section-title">Improvements</p>
            <pre className="panel-pre">{result?.improvements || "Suggestions will appear here after review."}</pre>
          </div>
          <div className="panel">
            <p className="section-title">Fixed Code</p>
            <pre className="panel-pre">{result?.fixed_code || "Fixed code will appear here after review."}</pre>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;