const MODEL = 'gemini-3.6-flash'
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`

export class ApiError extends Error {
  constructor(message, status, type) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.type = type
  }
}

// messages: [{ role: 'user' | 'assistant', content: string }]
// Gemini only knows 'user' and 'model' roles, so 'assistant' is mapped to 'model'.
function toGeminiContents(messages) {
  return messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }))
}

export async function sendMessage({ apiKey, system, messages, maxTokens = 1536 }) {
  if (!apiKey || !apiKey.trim()) {
    throw new ApiError('No API key entered. Add your Gemini API key above to continue.', 0, 'missing_key')
  }

  let res
  try {
    res = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-goog-api-key': apiKey.trim(),
      },
      body: JSON.stringify({
        contents: toGeminiContents(messages),
        systemInstruction: { parts: [{ text: system }] },
        generationConfig: { maxOutputTokens: maxTokens },
      }),
    })
  } catch {
    throw new ApiError('Could not reach the Gemini API. Check your internet connection.', 0, 'network_error')
  }

  if (!res.ok) {
    let body = null
    try {
      body = await res.json()
    } catch {
      // ignore, keep body null
    }
    const type = body?.error?.status
    let message = body?.error?.message || `Request failed (status ${res.status}).`
    if (res.status === 400) message = 'That API key looks invalid. Double-check you copied it correctly.'
    if (res.status === 403) message = 'That API key was rejected. Double-check you copied it correctly and that it has Gemini API access enabled.'
    if (res.status === 429) message = "You've hit the free-tier rate limit. Wait a moment and try again."
    if (res.status >= 500) message = 'The Gemini API is having issues right now. Please try again shortly.'
    throw new ApiError(message, res.status, type)
  }

  const data = await res.json()

  if (!data.candidates || data.candidates.length === 0) {
    const blockReason = data.promptFeedback?.blockReason
    if (blockReason) {
      throw new ApiError(`Gemini blocked this request (${blockReason}). Try rephrasing.`, 0, 'blocked')
    }
    return ''
  }

  const candidate = data.candidates[0]
  if (candidate.finishReason === 'SAFETY' && !candidate.content?.parts?.length) {
    throw new ApiError('Gemini blocked this response for safety reasons. Try rephrasing your message.', 0, 'blocked')
  }

  return (candidate.content?.parts || []).map((part) => part.text || '').join('')
}
