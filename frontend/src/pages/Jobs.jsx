import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../api/client";
import CandidateRow from "../components/CandidateRow";
import KeywordChips from "../components/KeywordChips";
import EmptyState from "../components/EmptyState";

export default function Jobs() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState(null);

  const selectedJobId = searchParams.get("rank");
  const [ranking, setRanking] = useState(null);
  const [rankLoading, setRankLoading] = useState(false);
  const [rankError, setRankError] = useState(null);

  useEffect(() => {
    loadJobs();
  }, []);

  useEffect(() => {
    if (selectedJobId) loadRanking(selectedJobId);
  }, [selectedJobId]);

  function loadJobs() {
    api.listJobs().then((res) => setJobs(res.data)).catch(() => {});
  }

  function loadRanking(jobId) {
    setRankLoading(true);
    setRankError(null);
    api
      .rankCandidates(jobId)
      .then((res) => setRanking(res.data))
      .catch((err) => setRankError(err?.response?.data?.detail || "Could not rank candidates."))
      .finally(() => setRankLoading(false));
  }

  async function handleCreate(e) {
    e.preventDefault();
    setCreating(true);
    setCreateError(null);
    try {
      const res = await api.createJob(form);
      setForm({ title: "", description: "" });
      loadJobs();
      setSearchParams({ rank: String(res.data.id) });
    } catch (err) {
      setCreateError(err?.response?.data?.detail || "Failed to create job.");
    } finally {
      setCreating(false);
    }
  }

  return (
    <div className="max-w-6xl">
      <header className="mb-8">
        <div className="text-xs font-mono text-match-high uppercase tracking-wider mb-2">
          Jobs &amp; Ranking
        </div>
        <h1 className="font-display text-2xl font-600 text-ink-900 mb-2">
          Post a job, rank your candidates
        </h1>
        <p className="text-sm text-ink-500 max-w-xl">
          Every uploaded resume is scored against the job description using TF-IDF
          cosine similarity, ranked highest match first.
        </p>
      </header>

      <div className="grid grid-cols-3 gap-6">
        {/* Left: job list + create form */}
        <div className="space-y-5">
          <form
            onSubmit={handleCreate}
            className="rounded-xl border border-paper-300 bg-paper-50 p-5 paper-shadow"
          >
            <h2 className="font-display font-600 text-ink-900 text-sm mb-3">New job</h2>
            <input
              type="text"
              placeholder="Job title"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              className="w-full rounded-lg bg-paper-100 border border-paper-300 px-3 py-2 text-sm mb-3 focus:outline-none focus:border-match-high/60"
              required
            />
            <textarea
              placeholder="Paste the full job description…"
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              rows={6}
              className="w-full rounded-lg bg-paper-100 border border-paper-300 px-3 py-2 text-sm mb-3 focus:outline-none focus:border-match-high/60 resize-none"
              required
            />
            <button
              type="submit"
              disabled={creating}
              className="w-full py-2.5 rounded-lg bg-desk-950 text-paper-50 text-sm font-medium hover:bg-desk-900 transition-colors disabled:opacity-50"
            >
              {creating ? "Creating…" : "Create job & rank candidates"}
            </button>
            {createError && <div className="text-match-low text-xs mt-2">{createError}</div>}
          </form>

          <div className="rounded-xl border border-paper-300 bg-paper-50 p-5 paper-shadow">
            <h2 className="font-display font-600 text-ink-900 text-sm mb-3">All jobs</h2>
            {jobs.length === 0 && <p className="text-xs text-ink-400">No jobs posted yet.</p>}
            <div className="space-y-1.5">
              {jobs.map((j) => (
                <button
                  key={j.id}
                  onClick={() => setSearchParams({ rank: String(j.id) })}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                    String(j.id) === selectedJobId
                      ? "bg-match-high/10 text-match-high border border-match-high/30"
                      : "text-ink-700 hover:bg-paper-100 border border-transparent"
                  }`}
                >
                  {j.title}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: ranking results */}
        <div className="col-span-2">
          {!selectedJobId && (
            <EmptyState
              title="Select or create a job"
              message="Choose a job on the left, or post a new one, to see ranked candidates."
            />
          )}

          {selectedJobId && rankLoading && (
            <div className="text-ink-400 text-sm font-mono">Ranking candidates…</div>
          )}

          {selectedJobId && !rankLoading && rankError && (
            <EmptyState
              title="Couldn't rank candidates"
              message={rankError}
              actionLabel="Upload resumes"
              actionTo="/resumes"
            />
          )}

          {selectedJobId && !rankLoading && !rankError && ranking && (
            <>
              <div className="rounded-xl border border-paper-300 bg-paper-50 p-5 paper-shadow mb-4">
                <div className="text-[11px] uppercase tracking-wide text-ink-400 font-mono mb-2">
                  Top keywords in "{ranking.job_title}"
                </div>
                <KeywordChips keywords={ranking.top_keywords} variant="reference" />
              </div>

              <div className="space-y-3">
                {ranking.candidates.map((c) => (
                  <CandidateRow key={c.resume_id} candidate={c} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
