import { useState, useCallback } from 'react'
import { SYSTEM_PROMPT, OPENAI_MODEL } from './config'

const API_URL = 'https://api.openai.com/v1/chat/completions'
const API_KEY = import.meta.env.VITE_OPENAI_KEY

export function useChat() {
  const [messages, setMessages]   = useState([])
  const [loading, setLoading]     = useState(false)
  const [error, setError]         = useState(null)

  const sendMessage = useCallback(async (text) => {
    const content = text.trim()
    if (!content || loading) return

    setError(null)

    const userMsg = { role: 'user', content }
    const updated = [...messages, userMsg]
    setMessages(updated)
    setLoading(true)

    try {
      if (!API_KEY || API_KEY === 'sk-proj-xxxxxxxxxxxxxxxxxxxxxxxx') {
        throw new Error('Falta la API Key. Crea el archivo .env con VITE_OPENAI_KEY=sk-...')
      }

      const res = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${API_KEY}`,
        },
        body: JSON.stringify({
          model: OPENAI_MODEL,
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...updated,
          ],
          max_tokens: 600,
          temperature: 0.7,
        }),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error?.message || `Error HTTP ${res.status}`)
      }

      const data = await res.json()
      const reply = data.choices[0].message
      setMessages((prev) => [...prev, reply])

    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [messages, loading])

  const clearChat = useCallback(() => {
    setMessages([])
    setError(null)
  }, [])

  return { messages, loading, error, sendMessage, clearChat }
}
