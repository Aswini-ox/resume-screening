import { useEffect, useRef, useState } from "react";
import { api } from "../api/client";
import ResumeCard from "../components/ResumeCard";
import EmptyState from "../components/EmptyState";

export default function Resumes() {
  const fileInput = useRef(null);
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadResumes();
  }, []);

  function loadResumes() {
    setLoading(true);
    api
      .listResumes()
      .then((res) => setResumes(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }

  async function handleUpload(e) {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    setUploading(true);
    setError(null);
    for (const file of files) {
      try {
        await api.uploadResume(file);
      } catch (err) {
        setError(err?.response?.data?.detail || `Failed to upload ${file.name}`);
      }
    }
    setUploading(false);
    if (fileInput.current) fileInput.current.value = "";
    loadResumes();
  }

  async function handleDelete(id) {
    await api.deleteResume(id);
    loadResumes();
  }

  return (
    <div className="max-w-6xl">
      <header className="mb-8 flex items-start justify-between">
        <div>
          <div className="text-xs font-mono text-match-high uppercase tracking-wider mb-2">
            Resumes
          </div>
          <h1 className="font-display text-2xl font-600 text-ink-900 mb-2">Candidate library</h1>
          <p className="text-sm text-ink-500 max-w-xl">
            Upload PDF, DOCX, or TXT resumes. Each one is text-extracted and, once a
            classifier is trained, auto-tagged with a predicted job category.
          </p>
        </div>

        <label className="cursor-pointer shrink-0">
          <input
            ref={fileInput}
            type="file"
            accept=".pdf,.docx,.txt"
            multiple
            onChange={handleUpload}
            className="hidden"
          />
          <span className="inline-block px-4 py-2.5 rounded-lg bg-desk-950 text-paper-50 text-sm font-medium hover:bg-desk-900 transition-colors">
            {uploading ? "Uploading…" : "+ Upload resumes"}
          </span>
        </label>
      </header>

      {error && <div className="text-match-low text-sm mb-4">{error}</div>}

      {loading && <div className="text-ink-400 text-sm font-mono">Loading…</div>}

      {!loading && resumes.length === 0 && (
        <EmptyState
          title="No resumes uploaded yet"
          message="Click 'Upload resumes' above to add PDF, DOCX, or TXT candidate resumes."
        />
      )}

      {!loading && resumes.length > 0 && (
        <div className="grid grid-cols-3 gap-4">
          {resumes.map((r) => (
            <ResumeCard key={r.id} resume={r} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
