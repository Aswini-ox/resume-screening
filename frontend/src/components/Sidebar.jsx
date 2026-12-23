import { NavLink } from "react-router-dom";

const NAV_ITEMS = [
  { to: "/", label: "Overview", glyph: "◈" },
  { to: "/resumes", label: "Resumes", glyph: "▤" },
  { to: "/jobs", label: "Jobs & Ranking", glyph: "☰" },
  { to: "/train", label: "Classifier Training", glyph: "⌁" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 shrink-0 bg-desk-950 flex flex-col">
      <div className="px-6 py-6 border-b border-desk-700">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-md bg-match-high/15 border border-match-high/40 flex items-center justify-center text-match-high font-display text-sm">
            SD
          </div>
          <div>
            <div className="font-display font-600 text-paper-50 text-sm tracking-tight">
              ScreenDesk
            </div>
            <div className="text-[11px] text-desk-600 font-mono">TF-IDF · NB / SVM / LogReg</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-5 space-y-1">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              [
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors",
                isActive
                  ? "bg-desk-800 text-paper-50 border border-desk-600"
                  : "text-desk-600 hover:text-paper-100 hover:bg-desk-900 border border-transparent",
              ].join(" ")
            }
          >
            <span className="font-mono text-match-high text-base leading-none">{item.glyph}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="px-6 py-5 border-t border-desk-700">
        <div className="text-[11px] text-desk-600 leading-relaxed font-mono">
          FastAPI · scikit-learn
          <br />
          MLflow · Postgres · Redis
        </div>
      </div>
    </aside>
  );
}
