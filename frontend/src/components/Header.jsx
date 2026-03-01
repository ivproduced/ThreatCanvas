export default function Header({ onReset }) {
  return (
    <header className="flex items-center justify-between px-8 py-4 bg-deco-charcoal border-b-2 border-deco-gold z-10 relative">
      <div className="flex items-center gap-4">
        {/* Deco graphic element */}
        <div className="flex gap-1 h-8 w-8 relative">
          <div className="absolute inset-0 border border-deco-gold rotate-45 transform origin-center"></div>
          <div className="absolute inset-0 border border-deco-gold"></div>
        </div>
        
        <div>
          <h1 className="text-2xl font-serif text-deco-gold tracking-widest uppercase">ThreatCanvas</h1>
          <p className="text-[10px] text-deco-gold-light uppercase tracking-[0.3em] mt-1">AI-Powered Threat Modeling</p>
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="flex gap-3">
          <span className="text-[10px] uppercase font-bold tracking-widest px-3 py-1 bg-deco-obsidian text-deco-gold border border-deco-gold shadow-deco-sm">
            STRIDE + MITRE
          </span>
          <span className="text-[10px] uppercase font-bold tracking-widest px-3 py-1 bg-deco-obsidian text-deco-emerald border border-deco-emerald shadow-deco-emerald">
            Copilot SDK
          </span>
        </div>
        {onReset && (
          <button
            onClick={onReset}
            className="text-[11px] uppercase font-bold tracking-widest px-4 py-2 bg-deco-charcoal text-deco-gold border border-deco-gold hover:bg-deco-gold hover:text-deco-obsidian transition-all shadow-deco hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
          >
            ← New Analysis
          </button>
        )}
      </div>
    </header>
  )
}
