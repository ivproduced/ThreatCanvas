import { useState } from 'react'

const EXAMPLES = [
  {
    label: 'SaaS Platform',
    description: 'A React SaaS app with Node.js API, PostgreSQL database, Redis cache, Stripe payment integration, and AWS S3 for file storage. Users authenticate via OAuth 2.0 through Auth0.',
  },
  {
    label: 'Healthcare System',
    description: 'A HIPAA-compliant healthcare platform with a patient portal (React), REST API (Java Spring Boot), PostgreSQL database with encrypted PHI, HL7 FHIR integration to hospital EHR systems, and mobile apps for iOS/Android.',
  },
  {
    label: 'IoT Platform',
    description: 'An IoT platform managing 10,000 MQTT sensors publishing telemetry data. Includes an MQTT broker, time-series database (InfluxDB), analytics API (Python FastAPI), admin dashboard, and OTA firmware update service.',
  },
]

export default function InputPanel({ onAnalyze, loading, error }) {
  const [description, setDescription] = useState('')
  const [context, setContext] = useState('')
  const [showContext, setShowContext] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!description.trim()) return
    onAnalyze(description.trim(), context.trim())
  }

  const loadExample = (example) => {
    setDescription(example.description)
  }

  return (
    <div className="w-full max-w-3xl animate-fade-in mx-auto relative mt-12 p-8 bg-deco-charcoal border-2 border-deco-gold shadow-deco-lg before:content-[''] before:absolute before:-inset-2 before:border before:border-deco-gold before:z-[-1]">
      {/* Deco Corner Accents */}
      <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-deco-gold -translate-x-3 -translate-y-3"></div>
      <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-deco-gold translate-x-3 -translate-y-3"></div>
      <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-deco-gold -translate-x-3 translate-y-3"></div>
      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-deco-gold translate-x-3 translate-y-3"></div>

      <div className="text-center mb-10 relative">
        <div className="flex justify-center mb-6">
          {/* Decorative Art Deco SVG icon */}
          <svg width="60" height="60" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 0L55 45L100 50L55 55L50 100L45 55L0 50L45 45L50 0Z" fill="#D4AF37"/>
            <rect x="25" y="25" width="50" height="50" stroke="#D4AF37" strokeWidth="2" transform="rotate(45 50 50)"/>
            <rect x="35" y="35" width="30" height="30" stroke="#D4AF37" strokeWidth="2"/>
            <circle cx="50" cy="50" r="8" fill="#0B0C10" stroke="#D4AF37" strokeWidth="2"/>
          </svg>
        </div>
        <h2 className="text-4xl font-serif text-deco-gold mb-3 tracking-widest uppercase">ThreatCanvas</h2>
        <div className="h-px w-32 bg-deco-gold mx-auto mb-4 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-deco-obsidian border border-deco-gold rotate-45"></div>
        </div>
        <p className="text-deco-gold-light text-sm max-w-lg mx-auto tracking-wide font-light">
          Formalize your architecture in plain text. ThreatCanvas will manifest a structured STRIDE threat model.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
        <div className="relative">
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your system architecture...&#10;&#10;Example: A React frontend talks to a Node.js API server, which connects to a PostgreSQL database. Users authenticate via JWT tokens..."
            rows={7}
            className="w-full px-6 py-5 bg-[#0B0C10] border border-deco-gold text-[#F3E5AB] placeholder-[#F3E5AB]/40 text-sm leading-relaxed focus:outline-none focus:ring-1 focus:ring-deco-gold resize-none transition-all shadow-deco-sm"
          />
        </div>

        {/* Example buttons */}
        <div className="flex items-center gap-3 flex-wrap border-b border-deco-gold/20 pb-4">
          <span className="text-[10px] text-deco-gold uppercase tracking-[0.2em] font-bold">Presets:</span>
          {EXAMPLES.map((ex) => (
            <button
              key={ex.label}
              type="button"
              onClick={() => loadExample(ex)}
              className="text-[11px] uppercase tracking-widest px-4 py-1.5 bg-transparent text-deco-gold-light hover:text-deco-obsidian hover:bg-deco-gold border border-deco-gold/40 hover:border-deco-gold transition-all"
            >
              {ex.label}
            </button>
          ))}
        </div>

        {/* Optional context toggle */}
        <div>
          <button
            type="button"
            onClick={() => setShowContext(!showContext)}
            className="text-[11px] uppercase tracking-widest font-bold text-deco-gold hover:text-deco-gold-light transition-colors flex items-center gap-2"
          >
            <span className="inline-block w-4 h-4 border border-deco-gold flex items-center justify-center text-[10px]">
              {showContext ? '−' : '+'}
            </span>
            Additional Context (Compliance, etc)
          </button>
          {showContext && (
            <div className="mt-3 relative">
              <textarea
                value={context}
                onChange={(e) => setContext(e.target.value)}
                placeholder="e.g., HIPAA compliance required, financial services industry, SOC2 Type II..."
                rows={2}
                className="w-full px-5 py-3 bg-[#0B0C10] border border-deco-gold/50 text-[#F3E5AB] placeholder-[#F3E5AB]/30 text-sm focus:outline-none focus:border-deco-gold resize-none transition-all"
              />
            </div>
          )}
        </div>

        {error && (
          <div className="px-5 py-4 bg-deco-ruby/20 border border-deco-ruby text-red-300 text-sm uppercase tracking-wide flex items-center gap-3">
             <div className="w-2 h-2 bg-deco-ruby rotate-45"></div>
             {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !description.trim()}
          className="w-full py-4 mt-4 font-serif text-lg tracking-[0.2em] uppercase transition-all disabled:opacity-40 disabled:cursor-not-allowed bg-deco-gold hover:bg-deco-gold-light text-deco-obsidian shadow-deco active:translate-x-[2px] active:translate-y-[2px] active:shadow-none border border-deco-gold border-t-2"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-3">
              <svg className="animate-spin h-5 w-5 text-deco-obsidian" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Commencing Analysis...
            </span>
          ) : (
            'Generate Threat Model'
          )}
        </button>
      </form>
    </div>
  )
}
