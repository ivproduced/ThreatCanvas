import { Handle, Position } from 'reactflow'

const TYPE_ICONS = {
  web_app: '◈',
  api: '⚡',
  database: '⛁',
  storage: '⛃',
  queue: '✉',
  cache: '✦',
  auth: '⚿',
  user: '♙',
  external: '❂',
  service: '⚙',
  iot: '✆',
  mobile: '📱',
}

const SEVERITY_BG = {
  critical: 'bg-deco-ruby text-white',
  high: 'bg-[#C1440E] text-white',
  medium: 'bg-deco-gold text-deco-obsidian',
  low: 'bg-deco-slate text-deco-gold',
}

export default function ComponentNode({ data }) {
  const icon = TYPE_ICONS[data.type] || '⬡'
  const isSelected = data.selected
  const inAttackPath = data.inAttackPath
  const threatCount = data.threatCount || 0
  const maxSev = data.maxSeverity

  return (
    <div
      className={`
        relative px-5 py-4 border-2
        transition-all duration-200 cursor-pointer min-w-[200px] bg-deco-charcoal
        ${isSelected
          ? 'border-deco-gold shadow-deco-lg node-selected'
          : inAttackPath
            ? 'border-deco-ruby shadow-deco-ruby'
            : 'border-deco-gold/40 hover:border-deco-gold/80 hover:shadow-deco-sm'
        }
      `}
    >
      <Handle type="target" position={Position.Left} className="!bg-deco-obsidian !border-deco-gold !w-3 !h-3 !rounded-none !rotate-45" />
      <Handle type="source" position={Position.Right} className="!bg-deco-obsidian !border-deco-gold !w-3 !h-3 !rounded-none !rotate-45" />

      {/* Decorative inner border */}
      <div className={`absolute inset-1 border ${inAttackPath ? 'border-deco-ruby/40' : 'border-deco-gold/20'} pointer-events-none`}></div>

      <div className="flex items-center gap-3 relative z-10">
        <div className="flex items-center justify-center w-8 h-8 border border-deco-gold bg-deco-obsidian shrink-0">
          <span className="text-xl text-deco-gold -mt-0.5">{icon}</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-sans font-bold text-deco-gold uppercase tracking-[0.1em] truncate">{data.name}</div>
          <div className="text-[9px] text-deco-gold-light uppercase tracking-[0.2em] mt-1">{data.type?.replace('_', ' ')}</div>
          {data.technologies?.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {data.technologies.slice(0, 2).map((t) => (
                <span key={t} className="text-[8px] px-1.5 py-0.5 border border-deco-gold/30 bg-deco-obsidian text-deco-gold-light uppercase tracking-widest">
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Threat badge */}
      {threatCount > 0 && (
        <div
          className={`
            absolute -top-3 -right-3 w-6 h-6 flex items-center justify-center font-bold text-[10px] transform rotate-45 border-2 border-deco-obsidian shadow-[2px_2px_0px_#0B0C10]
            ${SEVERITY_BG[maxSev] || SEVERITY_BG.low}
          `}
        >
          <span className="-rotate-45">{threatCount}</span>
        </div>
      )}

      {/* Attack path indicator */}
      {inAttackPath && (
        <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 bg-deco-ruby border border-deco-obsidian px-2 py-0.5">
          <span className="text-[8px] text-white uppercase tracking-widest font-bold">Infiltrated</span>
        </div>
      )}
    </div>
  )
}
