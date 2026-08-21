const API_URL = 'https://api.anthropic.com/v1/messages'
const MODEL = 'claude-sonnet-5'
const ANTHROPIC_VERSION = '2023-06-01'

export class ApiError extends Error {
  constructor(message, status, type) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.type = type
  }
}

// messages: [{ role: 'user' | 'assistant', content: string }]
export async function sendMessage({ apiKey, system, messages, maxTokens = 1536 }) {
  if (!apiKey || !apiKey.trim()) {
    throw new ApiError('No API key entered. Add your Anthropic API key above to continue.', 0, 'missing_key')
  }

  let res
  try {
    res = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': apiKey.trim(),
        'anthropic-version': ANTHROPIC_VERSION,
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: maxTokens,
        system,
        messages,
      }),
    })
  } catch {
    throw new ApiError('Could not reach the Anthropic API. Check your internet connection.', 0, 'network_error')
  }

  if (!res.ok) {
    let body = null
    try {
      body = await res.json()
    } catch {
      // ignore, keep body null
    }
    const type = body?.error?.type
    let message = body?.error?.message || `Request failed (status ${res.status}).`
    if (res.status === 401) message = 'That API key was rejected. Double-check you copied it correctly.'
    if (res.status === 429) message = "You've hit the rate limit or ran out of credits. Wait a moment and try again."
    if (res.status >= 500) message = 'The Anthropic API is having issues right now. Please try again shortly.'
    throw new ApiError(message, res.status, type)
  }

  const data = await res.json()
  return (data.content || []).map((block) => block.text || '').join('')
}
