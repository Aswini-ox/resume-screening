import MatchMeter, { tier } from "./MatchMeter";
import KeywordChips from "./KeywordChips";

const RANK_MEDAL = { 1: "🥇", 2: "🥈", 3: "🥉" };

export default function CandidateRow({ candidate }) {
  const t = tier(candidate.match_score);

  return (
    <div
      className="rounded-xl border bg-paper-50 p-5 paper-shadow"
      style={{ borderColor: `${t.color}33` }}
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-desk-950 text-paper-50 flex items-center justify-center font-mono text-xs font-medium shrink-0">
            {RANK_MEDAL[candidate.rank] || `#${candidate.rank}`}
          </div>
          <div>
            <h3 className="font-display font-600 text-ink-900 text-base leading-snug">
              {candidate.candidate_name || candidate.filename}
            </h3>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[11px] text-ink-400 font-mono">{candidate.filename}</span>
              {candidate.predicted_category && (
                <span className="text-[11px] px-1.5 py-0.5 rounded bg-desk-900/5 border border-desk-900/15 text-desk-800">
                  {candidate.predicted_category}
                </span>
              )}
            </div>
          </div>
        </div>
        <span
          className="text-[11px] font-mono px-2 py-0.5 rounded-full border shrink-0"
          style={{ color: t.color, borderColor: `${t.color}55`, background: `${t.color}0D` }}
        >
          {t.label}
        </span>
      </div>

      <div className="mb-3">
        <MatchMeter score={candidate.match_score} />
      </div>

      <KeywordChips keywords={candidate.matched_keywords} />
    </div>
  );
}
