const SEVERITY_COLORS = {
  critical: { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/30', dot: 'bg-red-500' },
  high:     { bg: 'bg-orange-500/10', text: 'text-orange-400', border: 'border-orange-500/30', dot: 'bg-orange-500' },
  medium:   { bg: 'bg-yellow-500/10', text: 'text-yellow-400', border: 'border-yellow-500/30', dot: 'bg-yellow-500' },
  low:      { bg: 'bg-slate-500/10', text: 'text-slate-400', border: 'border-slate-500/30', dot: 'bg-slate-500' },
}

const STRIDE_COLORS = {
  S: '#ef4444', T: '#f59e0b', R: '#8b5cf6', I: '#3b82f6', D: '#f97316', E: '#dc2626',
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
    <div className="w-[380px] bg-canvas-surface border-l border-canvas-border overflow-y-auto animate-slide-in-right">
      {/* Component header */}
      <div className="sticky top-0 bg-canvas-surface/95 backdrop-blur-sm border-b border-canvas-border z-10">
        <div className="flex items-center justify-between p-4">
          <div>
            <h3 className="text-sm font-bold text-white">{component.name}</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">
                {component.type?.replace('_', ' ')}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">
                {component.trust_zone}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-white transition-colors text-lg"
          >
            ✕
          </button>
        </div>
        {component.description && (
          <p className="px-4 pb-3 text-xs text-slate-400 -mt-1">{component.description}</p>
        )}
      </div>

      {/* Threats list */}
      <div className="p-4 space-y-3">
        <div className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">
          {threats.length} Threat{threats.length !== 1 ? 's' : ''} Found
        </div>

        {sorted.map((threat) => {
          const sev = SEVERITY_COLORS[threat.severity] || SEVERITY_COLORS.low
          return (
            <div
              key={threat.id}
              className={`rounded-lg border p-3 ${sev.bg} ${sev.border} transition-all`}
            >
              {/* Header row */}
              <div className="flex items-start gap-2 mb-2">
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0"
                  style={{
                    backgroundColor: STRIDE_COLORS[threat.stride_letter] + '20',
                    color: STRIDE_COLORS[threat.stride_letter],
                  }}
                >
                  {threat.stride_letter} — {STRIDE_NAMES[threat.stride_letter]}
                </span>
                <span className={`text-[10px] font-bold uppercase ml-auto ${sev.text}`}>
                  {threat.severity}
                </span>
              </div>

              <h4 className="text-xs font-semibold text-white mb-1">{threat.threat_title}</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed mb-2">
                {threat.threat_description}
              </p>

              {/* Details */}
              <div className="space-y-1.5 text-[11px]">
                {threat.attack_vector && (
                  <div className="flex gap-2">
                    <span className="text-slate-500 shrink-0">Attack:</span>
                    <span className="text-slate-300">{threat.attack_vector}</span>
                  </div>
                )}
                {threat.cvss_estimate && (
                  <div className="flex gap-2">
                    <span className="text-slate-500 shrink-0">CVSS:</span>
                    <span className={sev.text}>{threat.cvss_estimate}</span>
                  </div>
                )}
                {threat.mitre_tactic && (
                  <div className="flex gap-2">
                    <span className="text-slate-500 shrink-0">MITRE:</span>
                    <span className="text-slate-300">{threat.mitre_tactic}</span>
                  </div>
                )}
              </div>

              {/* Mitigation */}
              {threat.mitigation && (
                <div className="mt-2 pt-2 border-t border-white/5">
                  <div className="text-[10px] text-emerald-400 font-semibold mb-0.5">✓ Mitigation</div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{threat.mitigation}</p>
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
    <div className="w-[380px] bg-canvas-surface border-l border-canvas-border overflow-y-auto animate-slide-in-right">
      <div className="sticky top-0 bg-canvas-surface/95 backdrop-blur-sm border-b border-canvas-border z-10">
        <div className="flex items-center justify-between p-4">
          <div>
            <h3 className="text-sm font-bold text-red-400">⚠ Attack Path</h3>
            <p className="text-xs text-white mt-0.5">{path.name}</p>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors text-lg">
            ✕
          </button>
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div className={`rounded-lg p-3 ${sev.bg} border ${sev.border}`}>
          <div className="flex items-center justify-between mb-2">
            <span className={`text-xs font-bold uppercase ${sev.text}`}>{path.severity} severity</span>
            {path.likelihood && (
              <span className="text-[10px] text-slate-400">
                Likelihood: {path.likelihood}
              </span>
            )}
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">{path.description}</p>
        </div>

        {/* Kill chain steps */}
        <div>
          <div className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold mb-3">
            Kill Chain
          </div>
          <div className="space-y-0">
            {path.steps?.map((stepId, i) => {
              const comp = components?.find((c) => c.id === stepId)
              return (
                <div key={i} className="flex items-stretch gap-3">
                  <div className="flex flex-col items-center">
                    <div className="w-6 h-6 rounded-full bg-red-500/20 border border-red-500/40 flex items-center justify-center text-[10px] font-bold text-red-400">
                      {i + 1}
                    </div>
                    {i < path.steps.length - 1 && (
                      <div className="w-px flex-1 bg-red-500/20 my-1" />
                    )}
                  </div>
                  <div className="pb-4">
                    <div className="text-xs font-semibold text-white">
                      {comp?.name || stepId}
                    </div>
                    <div className="text-[10px] text-slate-500">
                      {comp?.type?.replace('_', ' ')} • {comp?.trust_zone}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Impact */}
        {path.impact && (
          <div className="rounded-lg bg-red-500/5 border border-red-500/20 p-3">
            <div className="text-[10px] text-red-400 font-semibold mb-1">💥 Impact</div>
            <p className="text-xs text-slate-300 leading-relaxed">{path.impact}</p>
          </div>
        )}
      </div>
    </div>
  )
}
