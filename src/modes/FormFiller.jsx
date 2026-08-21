import { useState } from 'react'
import Header from '../components/Header'
import ChatShell from '../components/ChatShell'
import FormPreview from '../components/FormPreview'
import { sendMessage, ApiError } from '../lib/anthropic'
import { buildRtiFormFillerPrompt, buildConsumerFormFillerPrompt } from '../lib/systemPrompts'
import { RTI_FORM_SCHEMA, CONSUMER_FORM_SCHEMA, parseFormReply } from '../lib/formSchemas'

const FORM_TYPES = [
  {
    id: 'rti',
    title: 'RTI Application',
    description: 'Get interviewed and have an RTI application filled out live.',
    schema: RTI_FORM_SCHEMA,
    buildPrompt: buildRtiFormFillerPrompt,
    opener: "Hi! I'll help you fill out an RTI application. First, which government department or public authority do you think holds the information you're after?",
  },
  {
    id: 'consumer',
    title: 'Consumer Complaint',
    description: 'Get interviewed and have a consumer complaint filled out live.',
    schema: CONSUMER_FORM_SCHEMA,
    buildPrompt: buildConsumerFormFillerPrompt,
    opener: "Hi! I'll help you fill out a consumer complaint. First, what did you buy, or what service did you hire, and from whom?",
  },
]

export default function FormFiller({ apiKey, setApiKey, onBack }) {
  const [formType, setFormType] = useState(null)
  const [messages, setMessages] = useState([])
  const [fieldValues, setFieldValues] = useState({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const active = FORM_TYPES.find((f) => f.id === formType)

  function chooseForm(type) {
    const cfg = FORM_TYPES.find((f) => f.id === type)
    setFormType(type)
    setFieldValues({})
    setMessages([{ role: 'assistant', content: cfg.opener, raw: cfg.opener }])
    setError('')
  }

  async function handleSend(text) {
    if (!active) return
    const apiMessages = [...messages, { role: 'user', content: text }]
    setMessages(apiMessages)
    setError('')
    setLoading(true)
    try {
      const raw = await sendMessage({
        apiKey,
        system: active.buildPrompt(),
        messages: apiMessages.map((m) => ({ role: m.role, content: m.raw ?? m.content })),
      })
      const { text: displayText, fields } = parseFormReply(raw)
      if (fields) setFieldValues((prev) => ({ ...prev, ...fields }))
      setMessages([...apiMessages, { role: 'assistant', content: displayText, raw }])
    } catch (err) {
      const message = err instanceof ApiError ? err.message : 'Something went wrong. Please try again.'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-screen">
      <Header
        title="Conversational Form-Filler"
        subtitle={active ? active.title : 'Pick a form to get started'}
        onBack={onBack}
        apiKey={apiKey}
        setApiKey={setApiKey}
      />

      {!active ? (
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-xl mx-auto px-4 py-8 space-y-4">
            {FORM_TYPES.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => chooseForm(f.id)}
                className="w-full text-left bg-white border border-slate-200 rounded-2xl p-5
                  shadow-sm hover:shadow-md hover:border-teal-300 transition-all"
              >
                <h3 className="font-semibold text-slate-900">{f.title}</h3>
                <p className="mt-1 text-sm text-slate-500">{f.description}</p>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex-1 min-h-0 max-w-5xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-0 md:gap-4 overflow-hidden">
          <div className="min-h-0 flex flex-col border-r border-slate-200 md:border-r">
            <ChatShell
              messages={messages}
              onSend={handleSend}
              loading={loading}
              error={error}
              placeholder="Type your answer..."
            />
          </div>
          <div className="hidden md:block overflow-y-auto p-4">
            <FormPreview schema={active.schema} values={fieldValues} />
          </div>
        </div>
      )}

      {active && (
        <div className="md:hidden border-t border-slate-200 p-4 overflow-y-auto max-h-72">
          <FormPreview schema={active.schema} values={fieldValues} />
        </div>
      )}
    </div>
  )
}
