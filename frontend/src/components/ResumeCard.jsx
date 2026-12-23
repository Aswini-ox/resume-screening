export default function ResumeCard({ resume, onDelete }) {
  return (
    <div className="relative rounded-lg border border-paper-300 bg-paper-50 paper-shadow overflow-hidden">
      {/* folded corner */}
      <div
        className="absolute top-0 right-0 w-6 h-6"
        style={{
          background: "linear-gradient(135deg, transparent 50%, #E8E0D0 50%)",
        }}
      />

      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-display font-600 text-ink-900 text-base leading-snug">
              {resume.candidate_name || "Unnamed candidate"}
            </h3>
            <div className="text-[11px] text-ink-400 font-mono mt-0.5">{resume.filename}</div>
          </div>
          {onDelete && (
            <button
              onClick={() => onDelete(resume.id)}
              className="text-ink-400 hover:text-match-low text-xs px-2 py-1 rounded transition-colors"
              title="Remove resume"
            >
              ✕
            </button>
          )}
        </div>

        {resume.predicted_category && (
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-desk-900/5 border border-desk-900/15 text-desk-800 font-medium">
              {resume.predicted_category}
            </span>
            {resume.predicted_confidence != null && (
              <span className="text-[11px] text-ink-400 font-mono">
                {Math.round(resume.predicted_confidence * 100)}% confidence
              </span>
            )}
          </div>
        )}

        <p className="text-xs text-ink-500 leading-relaxed line-clamp-3">{resume.text_preview}</p>

        <div className="mt-3 pt-3 border-t border-paper-200 text-[10px] text-ink-400 font-mono">
          uploaded {new Date(resume.uploaded_at).toLocaleString()}
        </div>
      </div>
    </div>
  );
}
