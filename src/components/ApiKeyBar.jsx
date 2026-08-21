import { useState } from 'react'

export default function ApiKeyBar({ apiKey, setApiKey, compact = false }) {
  const [visible, setVisible] = useState(false)

  return (
    <div className={compact ? 'w-full' : 'w-full max-w-xl mx-auto'}>
      <label className="block text-sm font-medium text-slate-700 mb-1">
        Anthropic API key
        <span className="ml-2 font-normal text-slate-400">
          (used only in your browser this session &mdash; never saved or sent anywhere else)
        </span>
      </label>
      <div className="flex gap-2">
        <input
          type={visible ? 'text' : 'password'}
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
          placeholder="sk-ant-..."
          autoComplete="off"
          className="flex-1 min-w-0 rounded-lg border border-slate-300 px-3 py-2 text-sm
            focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="shrink-0 rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium
            text-slate-600 hover:bg-slate-50"
        >
          {visible ? 'Hide' : 'Show'}
        </button>
      </div>
      {apiKey && (
        <p className="mt-1 text-xs text-teal-700">Key entered for this session.</p>
      )}
    </div>
  )
}
