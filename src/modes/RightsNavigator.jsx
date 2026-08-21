import Header from '../components/Header'
import ChatShell from '../components/ChatShell'
import { useChat } from '../lib/useChat'
import { RIGHTS_NAVIGATOR_PROMPT } from '../lib/systemPrompts'

export default function RightsNavigator({ apiKey, setApiKey, onBack }) {
  const { messages, loading, error, send } = useChat({
    apiKey,
    system: RIGHTS_NAVIGATOR_PROMPT,
  })

  return (
    <div className="flex flex-col h-screen">
      <Header
        title="Rights Navigator"
        subtitle="Tenant, consumer & workplace disputes"
        onBack={onBack}
        apiKey={apiKey}
        setApiKey={setApiKey}
      />
      <div className="flex-1 min-h-0 max-w-3xl w-full mx-auto">
        <ChatShell
          messages={messages}
          onSend={send}
          loading={loading}
          error={error}
          placeholder="Describe your situation, e.g. 'My landlord won't return my deposit...'"
          emptyState="Tell me what happened — who's involved, what went wrong, and roughly when. I'll explain your rights and what to do next."
        />
      </div>
    </div>
  )
}
