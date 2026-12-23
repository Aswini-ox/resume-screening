import { Link } from "react-router-dom";

export default function EmptyState({ title, message, actionLabel, actionTo }) {
  return (
    <div className="rounded-xl border border-dashed border-paper-300 bg-paper-50/60 px-8 py-14 flex flex-col items-center text-center">
      <div className="w-10 h-10 rounded-full border border-paper-300 flex items-center justify-center text-ink-400 font-mono text-sm mb-4">
        ◎
      </div>
      <h3 className="font-display text-ink-900 text-base font-600 mb-1.5">{title}</h3>
      <p className="text-sm text-ink-500 max-w-sm mb-5">{message}</p>
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="px-4 py-2 rounded-lg bg-match-high/10 border border-match-high/40 text-match-high text-sm font-medium hover:bg-match-high/20 transition-colors"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
