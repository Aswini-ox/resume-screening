export default function KeywordChips({ keywords, variant = "matched" }) {
  if (!keywords?.length) {
    return <span className="text-xs text-ink-400 italic">No overlapping keywords found</span>;
  }

  const styles =
    variant === "matched"
      ? "bg-match-high/10 border-match-high/30 text-match-high"
      : "bg-paper-200 border-paper-300 text-ink-700";

  return (
    <div className="flex flex-wrap gap-1.5">
      {keywords.map((kw) => (
        <span
          key={kw}
          className={`text-[11px] px-2 py-0.5 rounded-full border font-medium ${styles}`}
        >
          {kw}
        </span>
      ))}
    </div>
  );
}
