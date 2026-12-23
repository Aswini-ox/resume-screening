export default function KpiCard({ label, value, suffix, accent = "high" }) {
  const accentMap = {
    high: "text-match-high",
    mid: "text-match-mid",
    low: "text-match-low",
    ink: "text-ink-900",
  };

  return (
    <div className="rounded-xl border border-paper-300 bg-paper-50 px-5 py-4 paper-shadow">
      <div className="text-[11px] uppercase tracking-wider text-ink-500 font-mono mb-1.5">
        {label}
      </div>
      <div className="flex items-baseline gap-1.5">
        <span className={`font-display text-2xl font-600 font-tabular ${accentMap[accent]}`}>
          {value}
        </span>
        {suffix && <span className="text-xs text-ink-400 font-mono">{suffix}</span>}
      </div>
    </div>
  );
}
