function tier(score) {
  if (score >= 55) return { color: "#1F6D4C", label: "Strong match" };
  if (score >= 25) return { color: "#C1852B", label: "Partial match" };
  return { color: "#B5472F", label: "Weak match" };
}

export default function MatchMeter({ score, size = "md" }) {
  const t = tier(score);
  const height = size === "sm" ? "h-1.5" : "h-2";

  return (
    <div className="flex items-center gap-3">
      <div className={`flex-1 ${height} rounded-full bg-paper-200 overflow-hidden`}>
        <div
          className={`${height} rounded-full transition-all duration-500`}
          style={{ width: `${Math.min(score, 100)}%`, background: t.color }}
        />
      </div>
      <span
        className="font-mono font-tabular text-sm font-medium tabular-nums w-12 text-right"
        style={{ color: t.color }}
      >
        {score}%
      </span>
    </div>
  );
}

export { tier };
