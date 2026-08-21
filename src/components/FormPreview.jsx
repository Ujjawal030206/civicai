import { useState } from 'react'
import { formToText } from '../lib/formSchemas'

export default function FormPreview({ schema, values }) {
  const [copied, setCopied] = useState(false)

  async function copyForm() {
    try {
      await navigator.clipboard.writeText(formToText(schema, values))
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const filledCount = schema.fields.filter(([key]) => values[key]).length

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="font-semibold text-slate-900 text-sm">{schema.title}</h3>
          <p className="text-xs text-slate-400">
            {filledCount} / {schema.fields.length} fields filled
          </p>
        </div>
        <button
          type="button"
          onClick={copyForm}
          disabled={filledCount === 0}
          className="text-xs font-medium rounded-full border border-slate-300 px-3 py-1.5
            text-slate-600 hover:bg-slate-50 disabled:opacity-40"
        >
          {copied ? 'Copied!' : 'Copy form'}
        </button>
      </div>
      <dl className="space-y-2">
        {schema.fields.map(([key, label]) => (
          <div key={key} className="text-sm">
            <dt className="text-xs font-medium text-slate-400">{label}</dt>
            <dd
              className={`whitespace-pre-wrap ${
                values[key] ? 'text-slate-800' : 'text-slate-300 italic'
              }`}
            >
              {values[key] || 'not yet provided'}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
