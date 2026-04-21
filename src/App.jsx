import { useState, useRef, useEffect } from 'react'
import { useChat } from './useChat'
import { EMPRESA, SUGERENCIAS, BIENVENIDA } from './config'

// ── Íconos SVG inline ────────────────────────────────────────────────
const SendIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
)

const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /><path d="M9 6V4h6v2" />
  </svg>
)

// ── Burbuja de mensaje ───────────────────────────────────────────────
function Message({ role, content }) {
  const isUser = role === 'user'
  return (
    <div style={{
      display: 'flex',
      justifyContent: isUser ? 'flex-end' : 'flex-start',
      alignItems: 'flex-end',
      gap: 10,
      animation: 'fadeUp 0.2s ease forwards',
    }}>
      {!isUser && (
        <div style={avatarStyle}>
          {EMPRESA.nombre.slice(0, 2).toUpperCase()}
        </div>
      )}
      <div style={{
        maxWidth: '72%',
        padding: '11px 16px',
        borderRadius: isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
        fontSize: 14,
        lineHeight: 1.65,
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
        background: isUser
          ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
          : 'rgba(255,255,255,0.07)',
        color: '#f1f5f9',
        border: isUser ? 'none' : '1px solid rgba(255,255,255,0.1)',
        backdropFilter: isUser ? 'none' : 'blur(8px)',
      }}>
        {content}
      </div>
    </div>
  )
}

// ── Indicador "escribiendo..." ───────────────────────────────────────
function TypingIndicator() {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10 }}>
      <div style={avatarStyle}>{EMPRESA.nombre.slice(0, 2).toUpperCase()}</div>
      <div style={{
        padding: '14px 18px',
        borderRadius: '18px 18px 18px 4px',
        background: 'rgba(255,255,255,0.07)',
        border: '1px solid rgba(255,255,255,0.1)',
        display: 'flex',
        gap: 5,
        alignItems: 'center',
      }}>
        {[0, 150, 300].map((delay) => (
          <span key={delay} style={{
            width: 7, height: 7, borderRadius: '50%',
            background: '#818cf8',
            display: 'inline-block',
            animation: `bounce 1s ${delay}ms infinite ease-in-out`,
          }} />
        ))}
      </div>
    </div>
  )
}

// ── Estado vacío con sugerencias ─────────────────────────────────────
function EmptyState({ onSuggestion }) {
  return (
    <div style={{ margin: 'auto', textAlign: 'center', padding: '2rem 1rem', animation: 'fadeUp 0.3s ease' }}>
      <div style={{
        width: 64, height: 64, borderRadius: '50%',
        background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        margin: '0 auto 1.25rem',
        fontSize: 22, fontWeight: 700, color: '#fff', letterSpacing: 1,
      }}>
        {EMPRESA.nombre.slice(0, 2).toUpperCase()}
      </div>
      <p style={{ fontSize: 18, fontWeight: 600, color: '#f1f5f9', marginBottom: 6 }}>
        {BIENVENIDA}
      </p>
      <p style={{ fontSize: 13, color: '#64748b', marginBottom: 28 }}>
        Puedes preguntarme sobre la empresa
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
        {SUGERENCIAS.map((s) => (
          <button
            key={s}
            onClick={() => onSuggestion(s)}
            style={suggStyle}
            onMouseOver={e => e.currentTarget.style.background = 'rgba(99,102,241,0.15)'}
            onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}

// ── Componente principal ─────────────────────────────────────────────
export default function App() {
  const { messages, loading, error, sendMessage, clearChat } = useChat()
  const [input, setInput] = useState('')
  const bottomRef = useRef(null)
  const inputRef  = useRef(null)
  const isEmpty   = messages.length === 0

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  function handleSend() {
    if (!input.trim() || loading) return
    sendMessage(input)
    setInput('')
    setTimeout(() => inputRef.current?.focus(), 50)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  function handleSuggestion(text) {
    sendMessage(text)
    setTimeout(() => inputRef.current?.focus(), 50)
  }

  return (
    <div style={wrapperStyle}>
      {/* ── Header ── */}
      <div style={headerStyle}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={avatarStyle}>{EMPRESA.nombre.slice(0, 2).toUpperCase()}</div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 15, color: '#f1f5f9' }}>
              {EMPRESA.nombre}
            </div>
            <div style={{ fontSize: 12, color: '#64748b', display: 'flex', alignItems: 'center', gap: 5, marginTop: 2 }}>
              <span style={{
                width: 7, height: 7, borderRadius: '50%', background: '#22c55e',
                display: 'inline-block', animation: 'pulse 2s infinite',
              }} />
              Asistente virtual · en línea
            </div>
          </div>
        </div>
        {!isEmpty && (
          <button
            onClick={clearChat}
            title="Limpiar conversación"
            style={clearBtnStyle}
            onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
            onMouseOut={e => e.currentTarget.style.background = 'transparent'}
          >
            <TrashIcon /> Limpiar
          </button>
        )}
      </div>

      {/* ── Área de chat ── */}
      <div style={chatAreaStyle}>
        {isEmpty
          ? <EmptyState onSuggestion={handleSuggestion} />
          : (
            <>
              {messages.map((m, i) => (
                <Message key={i} role={m.role} content={m.content} />
              ))}
              {loading && <TypingIndicator />}
              {error && (
                <div style={errorStyle}>
                  ⚠️ {error}
                </div>
              )}
            </>
          )
        }
        <div ref={bottomRef} />
      </div>

      {/* ── Input ── */}
      <div style={inputWrapperStyle}>
        <div style={inputBoxStyle}>
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Escribe tu pregunta..."
            rows={1}
            style={textareaStyle}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || loading}
            style={{
              ...sendBtnStyle,
              opacity: !input.trim() || loading ? 0.35 : 1,
              cursor: !input.trim() || loading ? 'not-allowed' : 'pointer',
            }}
          >
            <SendIcon />
          </button>
        </div>
        <p style={{ textAlign: 'center', fontSize: 11, color: '#334155', marginTop: 8 }}>
          Enter para enviar · Shift + Enter para nueva línea
        </p>
      </div>
    </div>
  )
}

// ── Estilos ──────────────────────────────────────────────────────────
const wrapperStyle = {
  display: 'flex',
  flexDirection: 'column',
  height: '100vh',
  maxWidth: 700,
  margin: '0 auto',
  background: '#0f172a',
}

const headerStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '1rem 1.5rem',
  borderBottom: '1px solid rgba(255,255,255,0.07)',
  background: 'rgba(15,23,42,0.95)',
  backdropFilter: 'blur(10px)',
  flexShrink: 0,
}

const avatarStyle = {
  width: 36,
  height: 36,
  borderRadius: '50%',
  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
  color: '#fff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 700,
  fontSize: 11,
  letterSpacing: 1,
  flexShrink: 0,
}

const chatAreaStyle = {
  flex: 1,
  overflowY: 'auto',
  padding: '1.5rem',
  display: 'flex',
  flexDirection: 'column',
  gap: 14,
}

const inputWrapperStyle = {
  padding: '1rem 1.5rem 1.25rem',
  borderTop: '1px solid rgba(255,255,255,0.07)',
  background: 'rgba(15,23,42,0.95)',
  flexShrink: 0,
}

const inputBoxStyle = {
  display: 'flex',
  gap: 10,
  alignItems: 'flex-end',
  background: 'rgba(255,255,255,0.06)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 16,
  padding: '8px 8px 8px 16px',
}

const textareaStyle = {
  flex: 1,
  background: 'transparent',
  border: 'none',
  outline: 'none',
  color: '#f1f5f9',
  fontSize: 14,
  lineHeight: 1.6,
  resize: 'none',
  fontFamily: 'inherit',
  minHeight: 24,
  maxHeight: 120,
  paddingTop: 4,
}

const sendBtnStyle = {
  width: 38,
  height: 38,
  borderRadius: 10,
  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
  border: 'none',
  color: '#fff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  transition: 'opacity 0.15s, transform 0.1s',
}

const clearBtnStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  fontSize: 12,
  color: '#64748b',
  background: 'transparent',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: 8,
  padding: '6px 12px',
  cursor: 'pointer',
  transition: 'background 0.15s',
}

const suggStyle = {
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 20,
  padding: '9px 20px',
  fontSize: 13,
  color: '#cbd5e1',
  cursor: 'pointer',
  transition: 'background 0.15s',
  fontFamily: 'inherit',
}

const errorStyle = {
  background: 'rgba(239,68,68,0.1)',
  border: '1px solid rgba(239,68,68,0.3)',
  borderRadius: 10,
  padding: '10px 14px',
  fontSize: 13,
  color: '#fca5a5',
}
