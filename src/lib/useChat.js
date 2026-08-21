import { useState } from 'react'
import { sendMessage, ApiError } from './anthropic'

export function useChat({ apiKey, system }) {
  const [messages, setMessages] = useState([]) // { role, content }
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function send(text) {
    const next = [...messages, { role: 'user', content: text }]
    setMessages(next)
    setError('')
    setLoading(true)
    try {
      const reply = await sendMessage({
        apiKey,
        system,
        messages: next.map((m) => ({ role: m.role, content: m.content })),
      })
      setMessages([...next, { role: 'assistant', content: reply }])
      return reply
    } catch (err) {
      const message = err instanceof ApiError ? err.message : 'Something went wrong. Please try again.'
      setError(message)
      return null
    } finally {
      setLoading(false)
    }
  }

  return { messages, setMessages, loading, error, setError, send }
}
