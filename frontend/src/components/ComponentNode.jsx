import { Handle, Position } from 'reactflow'

const TYPE_ICONS = {
  web_app: '🌐',
  api: '⚡',
  database: '🗄️',
  storage: '📦',
  queue: '📨',
  cache: '⚡',
  auth: '🔐',
  user: '👤',
  external: '🌍',
  service: '⚙️',
  iot: '📡',
  mobile: '📱',
}

const SEVERITY_RING = {
  critical: 'ring-red-500 ring-2',
  high: 'ring-orange-500 ring-2',
  medium: 'ring-yellow-500 ring-1',
  low: 'ring-slate-500 ring-1',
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
        relative px-4 py-3 rounded-xl border backdrop-blur-sm
        transition-all duration-200 cursor-pointer min-w-[180px]
        ${isSelected
          ? 'border-blue-500 bg-blue-500/10 shadow-lg shadow-blue-500/20 node-selected'
          : inAttackPath
            ? 'border-red-500/60 bg-red-500/5 shadow-lg shadow-red-500/10'
            : 'border-canvas-border bg-canvas-surface hover:border-slate-600 hover:bg-slate-800/80'
        }
      `}
    >
      <Handle type="target" position={Position.Left} className="!bg-slate-600 !border-slate-500 !w-2 !h-2" />
      <Handle type="source" position={Position.Right} className="!bg-slate-600 !border-slate-500 !w-2 !h-2" />

      <div className="flex items-start gap-2.5">
        <span className="text-xl mt-0.5">{icon}</span>
        <div className="flex-1 min-w-0">
          <div className="text-xs font-semibold text-white truncate">{data.name}</div>
          <div className="text-[10px] text-slate-500 mt-0.5">{data.type?.replace('_', ' ')}</div>
          {data.technologies?.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-1">
              {data.technologies.slice(0, 2).map((t) => (
                <span key={t} className="text-[9px] px-1.5 py-0 rounded bg-slate-800 text-slate-400">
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
            absolute -top-2 -right-2 min-w-[20px] h-5 flex items-center justify-center
            rounded-full text-[10px] font-bold px-1.5
            ${maxSev === 'critical' ? 'bg-red-500 text-white' :
              maxSev === 'high' ? 'bg-orange-500 text-white' :
              maxSev === 'medium' ? 'bg-yellow-500 text-black' :
              'bg-slate-600 text-white'}
          `}
        >
          {threatCount}
        </div>
      )}

      {/* Attack path indicator */}
      {inAttackPath && (
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2">
          <span className="text-[10px] text-red-400">⚠ attack path</span>
        </div>
      )}
    </div>
  )
}
