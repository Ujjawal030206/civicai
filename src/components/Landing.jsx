import ApiKeyBar from './ApiKeyBar'

const MODES = [
  {
    id: 'rights',
    emoji: '⚖️',
    title: 'Rights Navigator',
    description:
      'Describe a tenant, consumer, or workplace problem in plain language and get clear rights, remedies, and next steps.',
  },
  {
    id: 'rti',
    emoji: '📝',
    title: 'RTI Drafting Agent',
    description:
      'Turn a plain-language question into a properly formatted Right to Information application.',
  },
  {
    id: 'scheme',
    emoji: '🏷️',
    title: 'Scheme Eligibility Reader',
    description:
      'Answer a few quick questions and find out which government schemes you likely qualify for.',
  },
  {
    id: 'form',
    emoji: '🧾',
    title: 'Conversational Form-Filler',
    description:
      'Get interviewed step by step while an official form fills itself out live, ready to copy or submit.',
  },
]

export default function Landing({ apiKey, setApiKey, onSelectMode }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-white">
      <div className="max-w-3xl mx-auto px-4 py-10 sm:py-14">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Civic<span className="text-teal-600">AI</span>
          </h1>
          <p className="mt-3 text-slate-600 max-w-xl mx-auto">
            Your rights as a citizen &mdash; tenant, consumer, RTI, and welfare entitlements &mdash;
            explained in plain language and turned into action, grounded in the actual law.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm mb-8">
          <ApiKeyBar apiKey={apiKey} setApiKey={setApiKey} />
          <p className="mt-2 text-xs text-slate-400">
            Get a key at{' '}
            <a
              href="https://console.anthropic.com/settings/keys"
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-slate-600"
            >
              console.anthropic.com
            </a>
            . You can also add it later inside any mode.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {MODES.map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => onSelectMode(mode.id)}
              className="text-left bg-white border border-slate-200 rounded-2xl p-5 shadow-sm
                hover:shadow-md hover:border-teal-300 transition-all group"
            >
              <div className="text-3xl mb-3">{mode.emoji}</div>
              <h2 className="font-semibold text-slate-900 group-hover:text-teal-700">
                {mode.title}
              </h2>
              <p className="mt-1 text-sm text-slate-500 leading-relaxed">{mode.description}</p>
            </button>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-slate-400">
          Not a substitute for professional legal advice. Answers are grounded in condensed
          reference material and may not reflect the latest amendments or your specific state's
          rules.
        </p>
      </div>
    </div>
  )
}
