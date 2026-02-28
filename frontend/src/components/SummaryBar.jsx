const RISK_COLORS = {
  Critical: { bg: 'bg-red-500', text: 'text-red-400', ring: 'ring-red-500/30' },
  High:     { bg: 'bg-orange-500', text: 'text-orange-400', ring: 'ring-orange-500/30' },
  Medium:   { bg: 'bg-yellow-500', text: 'text-yellow-400', ring: 'ring-yellow-500/30' },
  Low:      { bg: 'bg-emerald-500', text: 'text-emerald-400', ring: 'ring-emerald-500/30' },
}

export default function SummaryBar({ summary, attackPaths, onPathSelect, selectedPath }) {
  if (!summary) return null

  const risk = RISK_COLORS[summary.risk_rating] || RISK_COLORS.Medium

  return (
    <div className="flex items-center gap-4 px-4 py-2.5 bg-canvas-surface/80 border-b border-canvas-border text-xs">
      {/* Risk score badge */}
      <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ring-1 ${risk.ring} bg-black/20`}>
        <div className={`w-2 h-2 rounded-full ${risk.bg} animate-pulse`} />
        <span className={`font-bold ${risk.text}`}>
          Risk: {summary.risk_score}/100
        </span>
        <span className={`font-semibold ${risk.text} opacity-70`}>
          ({summary.risk_rating})
        </span>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-4 text-slate-400">
        <span className="flex items-center gap-1.5">
          <span className="text-blue-400">◆</span>
          {summary.component_count} components
        </span>
        <span className="flex items-center gap-1.5">
          <span className="text-amber-400">▲</span>
          {summary.threat_count} threats
        </span>
        <span className="flex items-center gap-1.5">
          <span className="text-red-400">⊘</span>
          {summary.attack_path_count} attack paths
        </span>
      </div>

      {/* Divider */}
      <div className="w-px h-5 bg-canvas-border" />

      {/* Trust zones */}
      {summary.trust_zones?.length > 0 && (
        <div className="flex items-center gap-1.5">
          <span className="text-slate-500">Zones:</span>
          {summary.trust_zones.map((z) => (
            <span key={z} className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 text-[10px]">
              {z}
            </span>
          ))}
        </div>
      )}

      {/* Spacer */}
      <div className="flex-1" />

      {/* Attack path selector */}
      {attackPaths.length > 0 && (
        <div className="flex items-center gap-2">
          <span className="text-slate-500 text-[10px] uppercase tracking-wider">Attack Paths:</span>
          {attackPaths.map((ap) => (
            <button
              key={ap.id}
              onClick={() => onPathSelect(ap.id === selectedPath?.id ? null : ap.id)}
              className={`
                text-[10px] px-2 py-1 rounded-md transition-all
                ${ap.id === selectedPath?.id
                  ? 'bg-red-500/20 text-red-400 border border-red-500/40'
                  : 'bg-slate-800 text-slate-400 border border-slate-700 hover:border-red-500/30 hover:text-red-400'
                }
              `}
            >
              {ap.name}
            </button>
          ))}
        </div>
      )}

      {/* Top risks */}
      {summary.top_risks?.length > 0 && (
        <div className="hidden xl:flex items-center gap-2">
          <span className="text-slate-500 text-[10px]">Top:</span>
          {summary.top_risks.slice(0, 2).map((r, i) => (
            <span key={i} className="text-[10px] text-amber-400/80 truncate max-w-[150px]">
              {r}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
