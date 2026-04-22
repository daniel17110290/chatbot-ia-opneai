import { useState, useRef, useEffect, useCallback } from 'react'
import { useChat, validateFile } from './useChat'
import { EMPRESA, SUGERENCIAS, BIENVENIDA, ALLOWED_TYPES } from './config'

// ── Íconos ───────────────────────────────────────────────────────────
const SendIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>
)
const AttachIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48"/>
  </svg>
)
const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/>
  </svg>
)
const XIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
)
const FileIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/>
  </svg>
)
const ImgIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
  </svg>
)

function fmtSize(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function FileBadge({ file }) {
  const isImage = ALLOWED_TYPES[file.type]?.isImage
  return (
    <div style={{ display:'inline-flex', alignItems:'center', gap:6, background:'rgba(255,255,255,0.12)', border:'1px solid rgba(255,255,255,0.2)', borderRadius:8, padding:'4px 8px', fontSize:12, color:'#e2e8f0', maxWidth:220 }}>
      {isImage ? <ImgIcon /> : <FileIcon />}
      <span style={{ overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', flex:1 }}>{file.name}</span>
      {file.size && <span style={{ opacity:0.6, flexShrink:0 }}>{fmtSize(file.size)}</span>}
    </div>
  )
}

function FilePreview({ file, preview, onRemove }) {
  const isImage = ALLOWED_TYPES[file.type]?.isImage
  return (
    <div style={{ display:'flex', alignItems:'center', gap:10, background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.12)', borderRadius:10, padding:'8px 12px', margin:'0 1.5rem 8px' }}>
      {isImage && preview
        ? <img src={preview} alt="" style={{ width:40, height:40, borderRadius:6, objectFit:'cover', flexShrink:0 }}/>
        : <div style={{ width:40, height:40, borderRadius:6, background:'rgba(99,102,241,0.2)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}><FileIcon/></div>
      }
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ fontSize:13, color:'#e2e8f0', fontWeight:500, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{file.name}</div>
        <div style={{ fontSize:11, color:'#64748b', marginTop:2 }}>{ALLOWED_TYPES[file.type]?.label} · {fmtSize(file.size)}</div>
      </div>
      <button onClick={onRemove} style={{ background:'rgba(255,255,255,0.08)', border:'none', borderRadius:'50%', width:24, height:24, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color:'#94a3b8', flexShrink:0 }}>
        <XIcon/>
      </button>
    </div>
  )
}

function Message({ role, content, file }) {
  const isUser = role === 'user'
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems: isUser ? 'flex-end' : 'flex-start', gap:6, animation:'fadeUp 0.22s ease forwards' }}>
      <div style={{ display:'flex', alignItems:'flex-end', gap:8 }}>
        {!isUser && <div style={avatarStyle}>{EMPRESA.nombre.slice(0,2).toUpperCase()}</div>}
        <div style={{ maxWidth:'72%', padding:'11px 15px', borderRadius: isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px', fontSize:14, lineHeight:1.65, whiteSpace:'pre-wrap', wordBreak:'break-word', background: isUser ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'rgba(255,255,255,0.07)', color:'#f1f5f9', border: isUser ? 'none' : '1px solid rgba(255,255,255,0.1)' }}>
          {content}
        </div>
      </div>
      {file && <div style={{ paddingLeft: isUser ? 0 : 44 }}><FileBadge file={file}/></div>}
    </div>
  )
}

function TypingIndicator() {
  return (
    <div style={{ display:'flex', alignItems:'flex-end', gap:8 }}>
      <div style={avatarStyle}>{EMPRESA.nombre.slice(0,2).toUpperCase()}</div>
      <div style={{ padding:'14px 18px', borderRadius:'18px 18px 18px 4px', background:'rgba(255,255,255,0.07)', border:'1px solid rgba(255,255,255,0.1)', display:'flex', gap:5, alignItems:'center' }}>
        {[0,150,300].map(d => <span key={d} style={{ width:7, height:7, borderRadius:'50%', background:'#818cf8', display:'inline-block', animation:`bounce 1s ${d}ms infinite ease-in-out` }}/>)}
      </div>
    </div>
  )
}

function EmptyState({ onSuggestion }) {
  return (
    <div style={{ margin:'auto', textAlign:'center', padding:'2rem 1rem', animation:'fadeUp 0.3s ease' }}>
      <div style={{ width:64, height:64, borderRadius:'50%', background:'linear-gradient(135deg, #6366f1, #8b5cf6)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1.25rem', fontSize:22, fontWeight:700, color:'#fff', letterSpacing:1 }}>
        {EMPRESA.nombre.slice(0,2).toUpperCase()}
      </div>
      <p style={{ fontSize:18, fontWeight:600, color:'#f1f5f9', marginBottom:6 }}>{BIENVENIDA}</p>
      <p style={{ fontSize:13, color:'#475569', marginBottom:10 }}>También puedo analizar imágenes y PDFs — usa el botón 📎</p>
      <div style={{ display:'flex', flexDirection:'column', gap:8, alignItems:'center', marginTop:16 }}>
        {SUGERENCIAS.map(s => (
          <button key={s} onClick={() => onSuggestion(s)} style={suggStyle}
            onMouseOver={e => e.currentTarget.style.background='rgba(99,102,241,0.15)'}
            onMouseOut={e => e.currentTarget.style.background='rgba(255,255,255,0.04)'}>
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function App() {
  const { messages, loading, error, sendMessage, clearChat } = useChat()
  const [input, setInput]           = useState('')
  const [file, setFile]             = useState(null)
  const [filePreview, setFilePreview] = useState(null)
  const [fileError, setFileError]   = useState(null)
  const [dragOver, setDragOver]     = useState(false)
  const bottomRef = useRef(null)
  const inputRef  = useRef(null)
  const fileRef   = useRef(null)
  const isEmpty   = messages.length === 0

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:'smooth' }) }, [messages, loading])

  const handleFile = useCallback((selected) => {
    setFileError(null)
    if (!selected) return
    const err = validateFile(selected)
    if (err) { setFileError(err); return }
    setFile(selected)
    if (ALLOWED_TYPES[selected.type]?.isImage) {
      setFilePreview(URL.createObjectURL(selected))
    } else {
      setFilePreview(null)
    }
  }, [])

  const removeFile = useCallback(() => {
    setFile(null); setFilePreview(null); setFileError(null)
    if (fileRef.current) fileRef.current.value = ''
  }, [])

  const handleDrop = useCallback((e) => {
    e.preventDefault(); setDragOver(false)
    const dropped = e.dataTransfer.files[0]
    if (dropped) handleFile(dropped)
  }, [handleFile])

  async function handleSend() {
    if ((!input.trim() && !file) || loading) return
    sendMessage(input, file)
    setInput('')
    removeFile()
    setTimeout(() => inputRef.current?.focus(), 50)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() }
  }

  function handleSuggestion(text) {
    sendMessage(text, null)
    setTimeout(() => inputRef.current?.focus(), 50)
  }

  return (
    <div style={{ ...wrapperStyle, borderColor: dragOver ? '#6366f1' : 'transparent', borderWidth:2, borderStyle:'solid', position:'relative' }}
      onDragOver={e => { e.preventDefault(); setDragOver(true) }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}>

      {/* Header */}
      <div style={headerStyle}>
        <div style={{ display:'flex', alignItems:'center', gap:12 }}>
          <div style={avatarStyle}>{EMPRESA.nombre.slice(0,2).toUpperCase()}</div>
          <div>
            <div style={{ fontWeight:600, fontSize:15, color:'#f1f5f9' }}>{EMPRESA.nombre}</div>
            <div style={{ fontSize:12, color:'#64748b', display:'flex', alignItems:'center', gap:5, marginTop:2 }}>
              <span style={{ width:7, height:7, borderRadius:'50%', background:'#22c55e', display:'inline-block', animation:'pulse 2s infinite' }}/>
              Asistente virtual · gpt-4o-mini · visión IA
            </div>
          </div>
        </div>
        {!isEmpty && (
          <button onClick={clearChat} style={clearBtnStyle}
            onMouseOver={e => e.currentTarget.style.background='rgba(255,255,255,0.08)'}
            onMouseOut={e => e.currentTarget.style.background='transparent'}>
            <TrashIcon/> Limpiar
          </button>
        )}
      </div>

      {/* Chat */}
      <div style={chatAreaStyle}>
        {isEmpty
          ? <EmptyState onSuggestion={handleSuggestion}/>
          : <>
              {messages.map((m, i) => <Message key={i} role={m.role} content={m.content} file={m.file}/>)}
              {loading && <TypingIndicator/>}
              {error && <div style={errorStyle}>⚠️ {error}</div>}
            </>
        }
        <div ref={bottomRef}/>
      </div>

      {/* Preview archivo */}
      {file && <FilePreview file={file} preview={filePreview} onRemove={removeFile}/>}
      {fileError && <div style={{ ...errorStyle, margin:'0 1.5rem 8px', fontSize:12 }}>⚠️ {fileError}</div>}

      {/* Drag overlay */}
      {dragOver && (
        <div style={{ position:'absolute', inset:0, background:'rgba(99,102,241,0.15)', border:'2px dashed #6366f1', zIndex:10, display:'flex', alignItems:'center', justifyContent:'center', pointerEvents:'none' }}>
          <div style={{ fontSize:16, color:'#818cf8', fontWeight:500 }}>Suelta aquí tu imagen o PDF</div>
        </div>
      )}

      {/* Input */}
      <div style={inputWrapperStyle}>
        <input ref={fileRef} type="file" accept=".jpg,.jpeg,.png,.webp,.gif,.pdf" style={{ display:'none' }} onChange={e => handleFile(e.target.files[0])}/>
        <div style={inputBoxStyle}>
          <button onClick={() => fileRef.current?.click()} title="Adjuntar imagen o PDF"
            style={{ ...iconBtnStyle, color: file ? '#818cf8' : '#475569', background: file ? 'rgba(99,102,241,0.15)' : 'transparent' }}>
            <AttachIcon/>
          </button>
          <textarea ref={inputRef} value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleKeyDown}
            placeholder={file ? 'Escribe qué quieres saber del archivo (o envía directo)...' : 'Escribe tu pregunta o adjunta un archivo...'}
            rows={1} style={textareaStyle}/>
          <button onClick={handleSend} disabled={(!input.trim() && !file) || loading}
            style={{ ...sendBtnStyle, opacity:((!input.trim()&&!file)||loading)?0.35:1, cursor:((!input.trim()&&!file)||loading)?'not-allowed':'pointer' }}>
            <SendIcon/>
          </button>
        </div>
        <p style={{ textAlign:'center', fontSize:11, color:'#1e293b', marginTop:8 }}>
          Arrastra una imagen o PDF · Enter para enviar · Shift+Enter nueva línea
        </p>
      </div>
    </div>
  )
}

// ── Estilos ──────────────────────────────────────────────────────────
const avatarStyle = { width:36, height:36, borderRadius:'50%', background:'linear-gradient(135deg, #6366f1, #8b5cf6)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:11, letterSpacing:1, flexShrink:0 }
const wrapperStyle = { display:'flex', flexDirection:'column', height:'100vh', maxWidth:700, margin:'0 auto', background:'#0f172a' }
const headerStyle = { display:'flex', alignItems:'center', justifyContent:'space-between', padding:'1rem 1.5rem', borderBottom:'1px solid rgba(255,255,255,0.07)', background:'rgba(15,23,42,0.95)', backdropFilter:'blur(10px)', flexShrink:0 }
const chatAreaStyle = { flex:1, overflowY:'auto', padding:'1.5rem', display:'flex', flexDirection:'column', gap:14 }
const inputWrapperStyle = { padding:'0.5rem 1.5rem 1.25rem', borderTop:'1px solid rgba(255,255,255,0.07)', background:'rgba(15,23,42,0.95)', flexShrink:0 }
const inputBoxStyle = { display:'flex', gap:8, alignItems:'flex-end', background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:16, padding:'6px 8px 6px 6px' }
const iconBtnStyle = { width:36, height:36, borderRadius:10, border:'none', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', transition:'all 0.15s', flexShrink:0 }
const textareaStyle = { flex:1, background:'transparent', border:'none', outline:'none', color:'#f1f5f9', fontSize:14, lineHeight:1.6, resize:'none', fontFamily:'inherit', minHeight:24, maxHeight:120, paddingTop:6 }
const sendBtnStyle = { width:38, height:38, borderRadius:10, background:'linear-gradient(135deg, #6366f1, #8b5cf6)', border:'none', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, transition:'opacity 0.15s' }
const clearBtnStyle = { display:'flex', alignItems:'center', gap:6, fontSize:12, color:'#64748b', background:'transparent', border:'1px solid rgba(255,255,255,0.08)', borderRadius:8, padding:'6px 12px', cursor:'pointer', transition:'background 0.15s' }
const suggStyle = { background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:20, padding:'9px 20px', fontSize:13, color:'#cbd5e1', cursor:'pointer', transition:'background 0.15s', fontFamily:'inherit' }
const errorStyle = { background:'rgba(239,68,68,0.1)', border:'1px solid rgba(239,68,68,0.3)', borderRadius:10, padding:'10px 14px', fontSize:13, color:'#fca5a5' }
