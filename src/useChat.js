import { useState, useCallback } from 'react'
import { SYSTEM_PROMPT, OPENAI_MODEL, ALLOWED_TYPES, MAX_FILE_MB } from './config'

const API_URL = 'https://api.openai.com/v1/chat/completions'
const API_KEY = import.meta.env.VITE_OPENAI_KEY

// ── Convierte File a base64 ──────────────────────────────────────────
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload  = () => resolve(reader.result.split(',')[1])
    reader.onerror = () => reject(new Error('No se pudo leer el archivo'))
    reader.readAsDataURL(file)
  })
}

// ── Renderiza PDF como imágenes usando pdf.js (CDN) ──────────────────
async function pdfToImages(file, maxPages = 4) {
  if (!window.pdfjsLib) {
    await new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js'
      script.onload = resolve
      script.onerror = () => reject(new Error('No se pudo cargar pdf.js'))
      document.head.appendChild(script)
    })
    window.pdfjsLib.GlobalWorkerOptions.workerSrc =
      'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'
  }
  const arrayBuffer = await file.arrayBuffer()
  const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise
  const totalPages = Math.min(pdf.numPages, maxPages)
  const images = []
  for (let i = 1; i <= totalPages; i++) {
    const page = await pdf.getPage(i)
    const viewport = page.getViewport({ scale: 2.0 })
    const canvas = document.createElement('canvas')
    canvas.width = viewport.width
    canvas.height = viewport.height
    await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise
    images.push(canvas.toDataURL('image/png', 0.92).split(',')[1])
  }
  return { images, totalPages: pdf.numPages }
}

// ── Valida el archivo ────────────────────────────────────────────────
export function validateFile(file) {
  if (!ALLOWED_TYPES[file.type])
    return `Tipo no soportado. Usa JPG, PNG, WEBP, GIF o PDF.`
  if (file.size > MAX_FILE_MB * 1024 * 1024)
    return `El archivo supera el límite de ${MAX_FILE_MB} MB.`
  return null
}

// ── Construye el content con archivo ────────────────────────────────
async function buildContentWithFile(text, file) {
  const info = ALLOWED_TYPES[file.type]
  const content = []
  const userText = text || 'Por favor analiza este archivo y extrae toda la información relevante de forma estructurada.'
  content.push({ type: 'text', text: userText })

  if (info.isImage) {
    const base64 = await fileToBase64(file)
    content.push({ type: 'image_url', image_url: { url: `data:${file.type};base64,${base64}`, detail: 'high' } })
  } else {
    const { images, totalPages } = await pdfToImages(file, 4)
    content.push({ type: 'text', text: `[PDF: "${file.name}" — ${totalPages} página(s). Mostrando las primeras ${images.length}.]` })
    for (const imgBase64 of images) {
      content.push({ type: 'image_url', image_url: { url: `data:image/png;base64,${imgBase64}`, detail: 'high' } })
    }
  }
  return content
}

// ── Hook principal ───────────────────────────────────────────────────
export function useChat() {
  const [messages, setMessages] = useState([])
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState(null)

  const sendMessage = useCallback(async (text, file = null) => {
    const trimmed = text?.trim() || ''
    if (!trimmed && !file) return
    if (loading) return

    setError(null)

    const userUiMsg = {
      role: 'user',
      content: trimmed || '(archivo adjunto)',
      file: file ? { name: file.name, type: file.type, size: file.size } : null,
    }

    const updatedMessages = [...messages, userUiMsg]
    setMessages(updatedMessages)
    setLoading(true)

    try {
      if (!API_KEY || API_KEY.includes('xxxxxxx')) {
        throw new Error('Falta la API Key. Crea el archivo .env con VITE_OPENAI_KEY=sk-...')
      }

      const apiMessages = updatedMessages.slice(0, -1).map(m => ({
        role: m.role,
        content: typeof m.content === 'string' ? m.content : String(m.content),
      }))

      const lastContent = file ? await buildContentWithFile(trimmed, file) : trimmed
      apiMessages.push({ role: 'user', content: lastContent })

      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${API_KEY}` },
        body: JSON.stringify({
          model: OPENAI_MODEL,
          messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...apiMessages],
          max_tokens: 1500,
          temperature: 0.3,
        }),
      })

      if (!res.ok) {
        const errData = await res.json()
        throw new Error(errData.error?.message || `Error HTTP ${res.status}`)
      }

      const data = await res.json()
      setMessages(prev => [...prev, { ...data.choices[0].message, file: null }])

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
