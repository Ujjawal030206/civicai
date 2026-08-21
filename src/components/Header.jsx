import { useState } from 'react'
import ApiKeyBar from './ApiKeyBar'

export default function Header({ title, subtitle, onBack, apiKey, setApiKey }) {
  const [showKey, setShowKey] = useState(false)

  return (
    <div className="border-b border-slate-200 bg-white/80 backdrop-blur sticky top-0 z-10">
      <div className="max-w-3xl mx-auto px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="shrink-0 rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            aria-label="Back to home"
          >
            &larr;
          </button>
          <div className="min-w-0 flex-1">
            <h1 className="text-base font-semibold text-slate-900 truncate">{title}</h1>
            {subtitle && <p className="text-xs text-slate-500 truncate">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={() => setShowKey((v) => !v)}
            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium border ${
              apiKey
                ? 'border-teal-200 bg-teal-50 text-teal-700'
                : 'border-amber-200 bg-amber-50 text-amber-700'
            }`}
          >
            {apiKey ? 'Key set' : 'Add API key'}
          </button>
        </div>
        {showKey && (
          <div className="pt-3">
            <ApiKeyBar apiKey={apiKey} setApiKey={setApiKey} compact />
          </div>
        )}
      </div>
    </div>
  )
}
