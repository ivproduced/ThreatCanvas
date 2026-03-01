const SEVERITY_COLORS = {
  critical: { bg: 'bg-deco-ruby/10', text: 'text-deco-ruby', border: 'border-deco-ruby/50', dot: 'bg-deco-ruby', fill: 'bg-deco-ruby' },
  high:     { bg: 'bg-[#C1440E]/10', text: 'text-[#C1440E]', border: 'border-[#C1440E]/50', dot: 'bg-[#C1440E]', fill: 'bg-[#C1440E]' },
  medium:   { bg: 'bg-deco-gold/10', text: 'text-deco-gold', border: 'border-deco-gold/50', dot: 'bg-deco-gold', fill: 'bg-deco-gold' },
  low:      { bg: 'bg-deco-slate/30', text: 'text-deco-gold-light', border: 'border-deco-gold/30', dot: 'bg-deco-slate', fill: 'bg-deco-slate' },
}

const STRIDE_COLORS = {
  S: '#C1440E', T: '#D4AF37', R: '#13505B', I: '#043927', D: '#8A0303', E: '#AA861A',
}

const STRIDE_NAMES = {
  S: 'Spoofing', T: 'Tampering', R: 'Repudiation',
  I: 'Info Disclosure', D: 'Denial of Service', E: 'Elevation of Privilege',
}

export default function FindingsPanel({ selectedNode, selectedPath, allComponents, onClose }) {
  if (selectedPath) {
    return <AttackPathDetail path={selectedPath} components={allComponents} onClose={onClose} />
  }

  if (!selectedNode) return null

  const { component, threats } = selectedNode
  const sorted = [...threats].sort((a, b) => {
    const order = { critical: 0, high: 1, medium: 2, low: 3 }
    return (order[a.severity] ?? 4) - (order[b.severity] ?? 4)
  })

  return (
    <div className="w-[420px] bg-deco-charcoal border-l-2 border-deco-gold overflow-y-auto h-full relative shadow-[-8px_0_20px_rgba(0,0,0,0.5)] z-50">
      {/* Decorative inset border */}
      <div className="absolute inset-2 border border-deco-gold/20 pointer-events-none z-0"></div>
      
      {/* Component header */}
      <div className="sticky top-0 bg-[#111216] border-b-2 border-deco-gold z-20 p-6 pt-8 shadow-md">
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-deco-gold translate-x-[-8px] translate-y-[8px] pointer-events-none"></div>
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-deco-gold translate-x-[8px] translate-y-[8px] pointer-events-none"></div>

        <div className="flex items-start justify-between relative z-10 gap-4">
          <div className="flex-1 min-w-0 pr-2">
            <div className="flex items-center gap-2 mb-2 opacity-80">
              <div className="w-1.5 h-1.5 bg-deco-gold rotate-45 shrink-0"></div>
              <div className="text-[9px] uppercase tracking-[0.2em] text-deco-gold font-bold truncate">Element Analysis</div>
            </div>
            <h3 className="text-xl font-serif text-deco-gold uppercase tracking-wider break-words">{component.name}</h3>
            <div className="flex flex-wrap items-center gap-2 mt-3">
              <span className="text-[9px] uppercase tracking-widest px-2 py-1 border border-deco-gold/40 bg-deco-obsidian text-deco-gold-light">
                {component.type?.replace('_', ' ')}
              </span>
              <span className="text-[9px] uppercase tracking-widest px-2 py-1 border border-deco-gold/40 bg-deco-obsidian text-deco-gold-light">
                {component.trust_zone}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center border border-deco-gold text-deco-gold hover:bg-deco-gold hover:text-deco-obsidian transition-colors text-sm shrink-0"
          >
            ✕
          </button>
        </div>
        {component.description && (
          <p className="mt-4 text-xs text-deco-gold-light/80 leading-relaxed relative z-10 border-t border-deco-gold/20 pt-4 font-light">
            {component.description}
          </p>
        )}
      </div>

      {/* Threats list */}
      <div className="p-6 space-y-6 relative z-10">
        <div className="flex items-center gap-3">
           <div className="h-px bg-deco-gold/40 flex-1"></div>
           <div className="text-[10px] text-deco-gold uppercase tracking-[0.3em] font-bold">
             {threats.length} Identified Threat{threats.length !== 1 ? 's' : ''}
           </div>
           <div className="h-px bg-deco-gold/40 flex-1"></div>
        </div>

        {sorted.map((threat) => {
          const sev = SEVERITY_COLORS[threat.severity] || SEVERITY_COLORS.low
          return (
            <div
              key={threat.id}
              className={`relative border-2 p-5 bg-deco-obsidian ${sev.border} transition-all group hover:shadow-deco-sm`}
            >
              {/* Corner accents for cards */}
              <div className={`absolute top-0 right-0 w-3 h-3 border-b border-l ${sev.border} bg-deco-charcoal`}></div>
              
              {/* Header row */}
              <div className="flex items-start gap-3 mb-4">
                <span
                  className="text-[9px] font-bold uppercase tracking-widest px-2 py-1 border shrink-0"
                  style={{
                    backgroundColor: STRIDE_COLORS[threat.stride_letter] + '15',
                    color: STRIDE_COLORS[threat.stride_letter],
                    borderColor: STRIDE_COLORS[threat.stride_letter] + '50'
                  }}
                >
                  <span className="opacity-60">{threat.stride_letter} //</span> {STRIDE_NAMES[threat.stride_letter]}
                </span>
                <span className={`text-[10px] font-bold uppercase tracking-widest ml-auto px-2 py-1 border ${sev.border} ${sev.text}`}>
                  {threat.severity}
                </span>
              </div>

              <h4 className="text-sm font-sans font-bold text-deco-gold uppercase tracking-wide mb-2 leading-snug break-words">{threat.threat_title}</h4>
              <p className="text-[11px] text-deco-gold-light/80 leading-relaxed mb-4 font-light break-words">
                {threat.threat_description}
              </p>

              {/* Details */}
              <div className="space-y-2 text-[10px] uppercase tracking-wider bg-deco-charcoal p-3 border border-deco-gold/20 mb-4 overflow-hidden">
                {threat.attack_vector && (
                  <div className="flex gap-2">
                    <span className="text-deco-gold/60 shrink-0 w-16">Vector:</span>
                    <span className="text-deco-gold-light break-words flex-1">{threat.attack_vector}</span>
                  </div>
                )}
                <div className="flex gap-2">
                  <span className="text-deco-gold/60 shrink-0 w-16">CVSS:</span>
                  <span className={`${sev.text} font-bold break-words flex-1`}>{threat.cvss_estimate || 'N/A'}</span>
                </div>
                {threat.mitre_tactic && (
                  <div className="flex gap-2">
                    <span className="text-deco-gold/60 shrink-0 w-16">MITRE:</span>
                    <span className="text-deco-gold-light break-words flex-1">{threat.mitre_tactic}</span>
                  </div>
                )}
              </div>

              {/* Mitigation */}
              {threat.mitigation && (
                <div className="mt-4 pt-3 border-t border-deco-gold/20">
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="w-1.5 h-1.5 bg-deco-emerald rotate-45"></div>
                    <div className="text-[9px] text-deco-emerald uppercase tracking-[0.2em] font-bold">Countermeasure</div>
                  </div>
                  <p className="text-[11px] text-deco-gold-light/80 leading-relaxed font-light">{threat.mitigation}</p>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function AttackPathDetail({ path, components, onClose }) {
  const sev = SEVERITY_COLORS[path.severity] || SEVERITY_COLORS.medium

  return (
    <div className="w-[420px] bg-deco-charcoal border-l-2 border-deco-ruby overflow-y-auto h-full relative shadow-[-8px_0_20px_rgba(138,3,3,0.2)] z-50">
      <div className="absolute inset-2 border border-deco-ruby/20 pointer-events-none z-0"></div>

      <div className="sticky top-0 bg-[#111216] border-b-2 border-deco-ruby z-20 p-6 pt-8 shadow-md">
         <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-deco-ruby translate-x-[-8px] translate-y-[8px] pointer-events-none"></div>
         <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-deco-ruby translate-x-[8px] translate-y-[8px] pointer-events-none"></div>

         <div className="flex items-start justify-between relative z-10 gap-4">
          <div className="flex-1 min-w-0 pr-2">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1.5 h-1.5 bg-deco-ruby rotate-45 animate-pulse shrink-0"></div>
              <span className="text-[9px] uppercase tracking-[0.2em] text-deco-ruby font-bold truncate">Breach Sequence</span>
            </div>
            <h3 className="text-lg font-serif text-white uppercase tracking-wider leading-snug break-words">{path.name}</h3>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center border border-deco-ruby text-deco-ruby hover:bg-deco-ruby hover:text-white transition-colors text-sm shrink-0">
            ✕
          </button>
        </div>
      </div>

      <div className="p-6 space-y-6 relative z-10">
        <div className={`p-5 bg-deco-obsidian border-2 ${sev.border}`}>
          <div className="flex items-center justify-between mb-3 border-b border-deco-ruby/30 pb-3">
            <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 border ${sev.border} ${sev.text}`}>{path.severity} cascade</span>
            {path.likelihood && (

              <span className="text-[10px] uppercase tracking-widest text-deco-gold/80 font-bold border border-deco-gold/20 px-2 py-1">
                Risk: {path.likelihood}
              </span>
            )}
          </div>
          <p className="text-[11px] text-deco-gold-light/80 leading-relaxed font-light">{path.description}</p>
        </div>

        {/* Kill chain steps */}
        <div className="relative pt-4">
          <div className="flex items-center gap-3 mb-6">
             <div className="h-px bg-deco-ruby/40 flex-1"></div>
             <div className="text-[10px] text-deco-ruby uppercase tracking-[0.3em] font-bold">
               Kill Chain Steps
             </div>
             <div className="h-px bg-deco-ruby/40 flex-1"></div>
          </div>
          <div className="space-y-0 relative z-10 pl-2">
            {path.steps?.map((stepId, i) => {
              const comp = components?.find((c) => c.id === stepId)
              return (
                <div key={i} className="flex items-stretch gap-4 relative group">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 bg-deco-obsidian border-2 border-deco-ruby flex items-center justify-center text-[10px] font-bold text-deco-ruby shadow-deco-ruby z-10 group-hover:bg-deco-ruby group-hover:text-white transition-colors relative">
                      {/* Inner corner dots */}
                      <div className="absolute top-0.5 left-0.5 w-[1px] h-[1px] bg-deco-ruby"></div>
                      <div className="absolute bottom-0.5 right-0.5 w-[1px] h-[1px] bg-deco-ruby"></div>
                      {i + 1}
                    </div>
                    {i < path.steps.length - 1 && (
                      <div className="w-[2px] bg-deco-ruby/40 flex-1 my-1"></div>
                    )}
                  </div>
                  <div className="pb-8 pt-1 flex-1">
                    <div className="bg-deco-charcoal border border-deco-gold/20 p-3 group-hover:border-deco-ruby/50 transition-colors shadow-deco-sm">
                      <div className="text-sm font-sans font-bold text-deco-gold uppercase tracking-widest leading-none mb-1">
                        {comp?.name || stepId}
                      </div>
                      <div className="text-[9px] text-deco-gold-light/60 uppercase tracking-widest">
                        {comp?.type?.replace('_', ' ')} • {comp?.trust_zone}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Impact */}
        {path.impact && (
          <div className="bg-deco-ruby/10 border-2 border-deco-ruby/50 p-4 mt-6">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-deco-ruby rotate-45"></div>
              <div className="text-[10px] text-deco-ruby uppercase tracking-[0.2em] font-bold">Catastrophic Impact</div>
            </div>
            <p className="text-[11px] text-deco-gold-light/90 leading-relaxed font-light">{path.impact}</p>
          </div>
        )}
      </div>
    </div>
  )
}
