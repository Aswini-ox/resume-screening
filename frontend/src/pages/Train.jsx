import { useEffect, useState } from "react";
import { api } from "../api/client";

const STEPS = [
  "Load labeled resume dataset",
  "Preprocess + tokenize + stem",
  "TF-IDF feature extraction",
  "Train Naive Bayes, SVM, Logistic Regression",
  "Evaluate + select best model",
  "Log to MLflow + persist",
];

export default function Train() {
  const [training, setTraining] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  function loadHistory() {
    api.trainHistory().then((res) => setHistory(res.data)).catch(() => {});
  }

  async function handleTrain() {
    setTraining(true);
    setError(null);
    setResult(null);
    try {
      const res = await api.train({ test_size: 0.2 });
      setResult(res.data);
      loadHistory();
    } catch (err) {
      setError(err?.response?.data?.detail || "Training failed.");
    } finally {
      setTraining(false);
    }
  }

  return (
    <div className="max-w-4xl">
      <header className="mb-8">
        <div className="text-xs font-mono text-match-high uppercase tracking-wider mb-2">
          Classifier Training
        </div>
        <h1 className="font-display text-2xl font-600 text-ink-900 mb-2">
          Train the resume category classifier
        </h1>
        <p className="text-sm text-ink-500 max-w-xl">
          Trains and compares three classic ML models on TF-IDF features from a labeled
          resume dataset, and keeps whichever scores highest to auto-tag future uploads.
        </p>
      </header>

      <div className="grid grid-cols-2 gap-5 mb-6">
        <div className="rounded-xl border border-paper-300 bg-paper-50 p-5 paper-shadow">
          <h2 className="font-display text-sm font-600 text-ink-900 mb-3">Pipeline steps</h2>
          <ol className="space-y-2 mb-5">
            {STEPS.map((step, i) => (
              <li key={step} className="flex items-center gap-2.5 text-xs text-ink-700">
                <span className="w-5 h-5 rounded-full border border-paper-300 flex items-center justify-center font-mono text-[10px] text-ink-400 shrink-0">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>

          <button
            onClick={handleTrain}
            disabled={training}
            className="w-full py-2.5 rounded-lg bg-desk-950 text-paper-50 text-sm font-medium hover:bg-desk-900 transition-colors disabled:opacity-50"
          >
            {training ? "Training…" : "Run training pipeline"}
          </button>

          {error && <div className="text-match-low text-xs mt-3">{error}</div>}
        </div>

        <div className="rounded-xl border border-paper-300 bg-paper-50 p-5 paper-shadow">
          <h2 className="font-display text-sm font-600 text-ink-900 mb-3">
            {result ? "Latest run results" : "Run history"}
          </h2>

          {result && (
            <div className="space-y-3">
              {result.model_scores.map((s) => (
                <div key={s.model}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span
                      className={`font-medium ${
                        s.model === result.best_model ? "text-match-high" : "text-ink-700"
                      }`}
                    >
                      {s.model} {s.model === result.best_model && "★ selected"}
                    </span>
                    <span className="font-mono text-ink-500">
                      {(s.accuracy * 100).toFixed(1)}% acc · {(s.f1_score * 100).toFixed(1)}% F1
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-paper-200 overflow-hidden">
                    <div
                      className="h-1.5 rounded-full bg-match-high"
                      style={{ width: `${s.accuracy * 100}%` }}
                    />
                  </div>
                </div>
              ))}
              <div className="pt-3 mt-3 border-t border-paper-200 text-[11px] text-ink-400 font-mono">
                {result.n_samples} samples · run #{result.run_id}
                {result.mlflow_run_id && <> · mlflow {result.mlflow_run_id.slice(0, 8)}</>}
              </div>
            </div>
          )}

          {!result && history.length === 0 && (
            <p className="text-xs text-ink-400">No training runs yet.</p>
          )}

          {!result && history.length > 0 && (
            <table className="w-full text-xs font-mono">
              <thead>
                <tr className="text-ink-400 text-left">
                  <th className="pb-2 font-medium">Run</th>
                  <th className="pb-2 font-medium">Best model</th>
                  <th className="pb-2 font-medium">Accuracy</th>
                </tr>
              </thead>
              <tbody>
                {history.map((h) => (
                  <tr key={h.id} className="border-t border-paper-200 text-ink-700">
                    <td className="py-2">#{h.id}</td>
                    <td className="py-2">{h.best_model}</td>
                    <td className="py-2">{(h.best_accuracy * 100).toFixed(1)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <p className="text-xs text-ink-400 max-w-2xl">
        Note: the bundled dataset is synthetically generated from keyword templates per
        category, so accuracy will look unrealistically high (often 100%). Swap in a real
        labeled resume dataset (e.g. from Kaggle) for meaningful benchmark numbers.
      </p>
    </div>
  );
}
