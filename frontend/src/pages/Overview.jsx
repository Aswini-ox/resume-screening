import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/client";
import KpiCard from "../components/KpiCard";
import EmptyState from "../components/EmptyState";

export default function Overview() {
  const [resumes, setResumes] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.listResumes(), api.listJobs(), api.trainHistory()])
      .then(([r, j, h]) => {
        setResumes(r.data);
        setJobs(j.data);
        setHistory(h.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const categorized = resumes.filter((r) => r.predicted_category).length;
  const latestRun = history[0];

  return (
    <div className="max-w-6xl">
      <header className="mb-8">
        <div className="text-xs font-mono text-match-high uppercase tracking-wider mb-2">
          Overview
        </div>
        <h1 className="font-display text-3xl font-600 text-ink-900 mb-2">
          Screen resumes at a glance
        </h1>
        <p className="text-sm text-ink-500 max-w-xl">
          Upload candidate resumes, post a job description, and let TF-IDF cosine
          similarity plus a trained classifier rank and tag every candidate for you.
        </p>
      </header>

      {loading && <div className="text-ink-400 text-sm font-mono">Loading…</div>}

      {!loading && (
        <>
          <div className="grid grid-cols-4 gap-4 mb-8">
            <KpiCard label="Resumes uploaded" value={resumes.length} accent="ink" />
            <KpiCard label="Auto-categorized" value={categorized} accent="high" />
            <KpiCard label="Open jobs" value={jobs.length} accent="mid" />
            <KpiCard
              label="Classifier accuracy"
              value={latestRun ? `${Math.round(latestRun.best_accuracy * 100)}%` : "—"}
              suffix={latestRun?.best_model}
              accent="low"
            />
          </div>

          {resumes.length === 0 && (
            <EmptyState
              title="No resumes yet"
              message="Upload a few candidate resumes (PDF, DOCX, or TXT) to get started."
              actionLabel="Upload resumes"
              actionTo="/resumes"
            />
          )}

          {resumes.length > 0 && jobs.length === 0 && (
            <EmptyState
              title="No job descriptions yet"
              message="Post a job description to rank your uploaded resumes against it."
              actionLabel="Create a job"
              actionTo="/jobs"
            />
          )}

          {resumes.length > 0 && jobs.length > 0 && (
            <div className="grid grid-cols-2 gap-5">
              <div className="rounded-xl border border-paper-300 bg-paper-50 p-5 paper-shadow">
                <h2 className="font-display font-600 text-ink-900 text-sm mb-3">
                  Recent resumes
                </h2>
                <div className="space-y-2">
                  {resumes.slice(0, 5).map((r) => (
                    <div key={r.id} className="flex items-center justify-between text-sm">
                      <span className="text-ink-700">{r.candidate_name || r.filename}</span>
                      <span className="text-[11px] text-ink-400 font-mono">
                        {r.predicted_category || "uncategorized"}
                      </span>
                    </div>
                  ))}
                </div>
                <Link
                  to="/resumes"
                  className="inline-block mt-4 text-xs text-match-high font-medium underline underline-offset-2"
                >
                  View all resumes →
                </Link>
              </div>

              <div className="rounded-xl border border-paper-300 bg-paper-50 p-5 paper-shadow">
                <h2 className="font-display font-600 text-ink-900 text-sm mb-3">Open jobs</h2>
                <div className="space-y-2">
                  {jobs.slice(0, 5).map((j) => (
                    <div key={j.id} className="flex items-center justify-between text-sm">
                      <span className="text-ink-700">{j.title}</span>
                      <Link
                        to={`/jobs?rank=${j.id}`}
                        className="text-[11px] text-match-high font-medium underline underline-offset-2"
                      >
                        View ranking →
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
