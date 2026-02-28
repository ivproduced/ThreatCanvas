export default function Header({ onReset }) {
  return (
    <header className="flex items-center justify-between px-6 py-3 bg-canvas-surface border-b border-canvas-border">
      <div className="flex items-center gap-3">
        <span className="text-2xl">🎯</span>
        <div>
          <h1 className="text-lg font-bold text-white tracking-tight">ThreatCanvas</h1>
          <p className="text-[11px] text-slate-500 -mt-0.5">AI-Powered Threat Modeling</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-[11px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
          STRIDE + MITRE ATT&CK
        </span>
        <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          Copilot SDK
        </span>
        {onReset && (
          <button
            onClick={onReset}
            className="text-xs px-3 py-1.5 rounded-md bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors border border-slate-700"
          >
            ← New Analysis
          </button>
        )}
      </div>
    </header>
  )
}
