import { useState } from 'react'
import Header from '../components/Header'
import ChatShell from '../components/ChatShell'
import { useChat } from '../lib/useChat'
import { RTI_DRAFTER_PROMPT } from '../lib/systemPrompts'

export default function RTIDrafter({ apiKey, setApiKey, onBack }) {
  const { messages, loading, error, send } = useChat({
    apiKey,
    system: RTI_DRAFTER_PROMPT,
  })
  const [copied, setCopied] = useState(false)

  const lastAssistant = [...messages].reverse().find((m) => m.role === 'assistant')

  async function copyDraft() {
    if (!lastAssistant) return
    try {
      await navigator.clipboard.writeText(lastAssistant.content)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="flex flex-col h-screen">
      <Header
        title="RTI Drafting Agent"
        subtitle="Right to Information Act, 2005"
        onBack={onBack}
        apiKey={apiKey}
        setApiKey={setApiKey}
      />
      <div className="flex-1 min-h-0 max-w-3xl w-full mx-auto flex flex-col">
        {lastAssistant && (
          <div className="px-4 pt-3">
            <button
              type="button"
              onClick={copyDraft}
              className="text-xs font-medium rounded-full border border-slate-300 px-3 py-1.5
                text-slate-600 hover:bg-slate-50"
            >
              {copied ? 'Copied!' : 'Copy latest reply'}
            </button>
          </div>
        )}
        <ChatShell
          messages={messages}
          onSend={send}
          loading={loading}
          error={error}
          placeholder="What information are you trying to get, and from which department?"
          emptyState="Tell me, in your own words, what you want to know and who might have that information (e.g. a municipal office, a government department). I'll ask a couple of quick questions and draft a ready-to-file RTI application for you."
        />
      </div>
    </div>
  )
}
