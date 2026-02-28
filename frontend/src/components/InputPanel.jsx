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
    <div className="w-full max-w-2xl animate-fade-in">
      <div className="text-center mb-8">
        <div className="text-5xl mb-4">🎯</div>
        <h2 className="text-3xl font-bold text-white mb-2">Describe Your System</h2>
        <p className="text-slate-400 text-sm max-w-md mx-auto">
          Write your architecture in plain English. ThreatCanvas will generate a full
          STRIDE threat model with interactive visualization.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your system architecture...&#10;&#10;Example: A React frontend talks to a Node.js API server, which connects to a PostgreSQL database. Users authenticate via JWT tokens. The API also integrates with a third-party payment service..."
            rows={7}
            className="w-full px-4 py-3 rounded-xl bg-canvas-surface border border-canvas-border text-white placeholder-slate-600 text-sm leading-relaxed focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/25 resize-none transition-all"
          />
        </div>

        {/* Example buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[11px] text-slate-500 uppercase tracking-wider">Try:</span>
          {EXAMPLES.map((ex) => (
            <button
              key={ex.label}
              type="button"
              onClick={() => loadExample(ex)}
              className="text-xs px-3 py-1 rounded-full bg-slate-800/50 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 border border-slate-700/50 hover:border-blue-500/30 transition-all"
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
            className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
          >
            {showContext ? '▾' : '▸'} Additional context (compliance, industry, etc.)
          </button>
          {showContext && (
            <textarea
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="e.g., HIPAA compliance required, financial services industry, SOC2 Type II..."
              rows={2}
              className="w-full mt-2 px-4 py-2 rounded-lg bg-canvas-surface border border-canvas-border text-white placeholder-slate-600 text-xs focus:outline-none focus:border-blue-500/50 resize-none transition-all"
            />
          )}
        </div>

        {error && (
          <div className="px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !description.trim()}
          className="w-full py-3 rounded-xl font-semibold text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Analyzing with Copilot SDK...
            </span>
          ) : (
            '🔍 Generate Threat Model'
          )}
        </button>
      </form>
    </div>
  )
}
