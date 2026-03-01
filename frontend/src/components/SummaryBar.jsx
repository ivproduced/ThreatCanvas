const RISK_COLORS = {
  Critical: { bg: 'bg-deco-ruby', text: 'text-deco-ruby', border: 'border-deco-ruby/50' },
  High:     { bg: 'bg-[#C1440E]', text: 'text-[#C1440E]', border: 'border-[#C1440E]/50' },
  Medium:   { bg: 'bg-deco-gold', text: 'text-deco-gold', border: 'border-deco-gold/50' },
  Low:      { bg: 'bg-deco-emerald', text: 'text-deco-emerald', border: 'border-deco-emerald/50' },
}

export default function SummaryBar({ summary, attackPaths, onPathSelect, selectedPath }) {
  if (!summary) return null

  const risk = RISK_COLORS[summary.risk_rating] || RISK_COLORS.Medium

  return (
    <div className="flex items-center gap-6 px-6 py-4 bg-[#0B0C10] border-t-2 border-deco-gold text-sm relative z-50 shadow-[0_-4px_15px_rgba(0,0,0,0.5)] flex-none h-[64px] overflow-x-auto whitespace-nowrap scrollbar-hide">
      {/* Risk score badge */}
      <div className={`flex items-center gap-3 px-4 py-2 border-2 ${risk.border} bg-[#111216] shadow-sm`}>
        <div className={`w-3 h-3 rotate-45 ${risk.bg} animate-deco-pulse`} />
        <span className={`font-sans font-bold uppercase tracking-widest text-sm ${risk.text}`}>
          Criticality: {summary.risk_score}
        </span>
        <span className={`font-serif text-xs uppercase tracking-widest ${risk.text}`}>
          // {summary.risk_rating}
        </span>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-6 text-[#F3E5AB] uppercase tracking-widest text-xs font-bold font-sans">
        <span className="flex items-center gap-2">
          <span className="text-deco-gold text-base">◈</span>
          {summary.component_count} Components
        </span>
        <span className="flex items-center gap-2">
          <span className="text-deco-gold text-base">▬</span>
          {summary.threat_count} Threats
        </span>
        <span className="flex items-center gap-2">
          <span className="text-deco-ruby text-base">⌖</span>
          {summary.attack_path_count} Vectors
        </span>
      </div>

      {/* Divider */}
      <div className="w-px h-8 bg-deco-gold/50" />

      {/* Trust zones */}
      {summary.trust_zones?.length > 0 && (
        <div className="flex items-center gap-3">
          <span className="text-[#F3E5AB] text-xs uppercase font-bold tracking-widest">Zones:</span>
          {summary.trust_zones.map((z) => (
            <span key={z} className="px-3 py-1.5 border border-deco-gold/50 bg-[#111216] text-[#F3E5AB] text-xs uppercase font-bold tracking-widest">
              {z}
            </span>
          ))}
        </div>
      )}

      {/* Spacer */}
      <div className="flex-1" />

      {/* Attack path selector */}
      {attackPaths.length > 0 && (
        <div className="flex items-center gap-3">
          <span className="text-deco-ruby text-xs uppercase font-bold tracking-widest border-b-2 border-deco-ruby/60 mr-2 pb-0.5">Intrusion Routes:</span>
          {attackPaths.map((ap) => (
            <button
              key={ap.id}
              onClick={() => onPathSelect(ap.id === selectedPath?.id ? null : ap.id)}
              className={`
                text-xs uppercase font-bold tracking-widest px-4 py-2 transition-all
                ${ap.id === selectedPath?.id
                  ? 'bg-deco-ruby text-white border-2 border-deco-ruby shadow-[0_0_10px_rgba(138,3,3,0.8)]'
                  : 'bg-[#111216] text-[#ff4444] border-2 border-deco-ruby/60 hover:border-deco-ruby hover:shadow-[3px_3px_0px_#8A0303]'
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
        <div className="hidden xl:flex items-center gap-4 pl-6 border-l-2 border-deco-gold/50">
          <span className="text-[#F3E5AB] text-xs uppercase font-bold tracking-widest">Priority Risks:</span>
          {summary.top_risks.slice(0, 2).map((r, i) => (
            <span key={i} className="text-xs uppercase font-bold tracking-widest text-deco-gold truncate max-w-[200px]">
              {r}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
