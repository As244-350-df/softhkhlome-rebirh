import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import { useAcademy } from '../../context/academyContext'
import { useToast } from '../../context/toastContext'

function renderInlineSegments(text) {
  if (!text) return null
  const parts = []
  const regex = /(`[^`]+`|\*\*[^*]+\*\*)/g
  let lastIndex = 0
  let match

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index))
    }
    const token = match[0]
    if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code
          key={`${match.index}-code`}
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.84em',
            padding: '0.1em 0.35em',
            borderRadius: '4px',
            backgroundColor: 'rgba(var(--bs-primary-rgb), 0.1)',
            color: 'var(--bs-link-color)'
          }}
        >
          {token.slice(1, -1)}
        </code>
      )
    } else if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(<strong key={`${match.index}-bold`}>{token.slice(2, -2)}</strong>)
    }
    lastIndex = regex.lastIndex
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex))
  }

  return parts
}

function TutorCodeSnippet({ lang, code }) {
  const { showToast } = useToast()
  const { language } = useAcademy()

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      showToast({
        type: 'success',
        title: language === 'en' ? 'Snippet Copied' : 'Code Yakoperedwa',
        message: ''
      })
    } catch {
      // Ignore clipboard failure quietly
    }
  }

  return (
    <div
      className="my-2 rounded-2 overflow-hidden"
      style={{ backgroundColor: '#060913', border: '1px solid rgba(77, 130, 255, 0.25)' }}
    >
      <div
        className="d-flex align-items-center justify-content-between px-2 py-1"
        style={{
          backgroundColor: '#0A1022',
          borderBottom: '1px solid rgba(77, 130, 255, 0.18)',
          fontSize: '0.7rem',
          fontFamily: 'var(--font-mono)',
          color: '#7DD3FC'
        }}
      >
        <span>{lang || 'code'}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="border-0 bg-transparent p-0 d-inline-flex align-items-center gap-1"
          style={{ color: '#94A3B8', fontSize: '0.7rem', cursor: 'pointer' }}
        >
          <i className="bi bi-clipboard" aria-hidden="true"></i>
          <span>Copy</span>
        </button>
      </div>
      <pre
        className="m-0 p-2"
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.79rem',
          lineHeight: 1.5,
          color: '#E2E8F0',
          overflowX: 'auto'
        }}
      >
        {code}
      </pre>
    </div>
  )
}

function TutorMessageContent({ text }) {
  if (!text) return null

  const blocks = []
  const fenceRegex = /```([a-zA-Z0-9_+-]*)\n?([\s\S]*?)```/g
  let lastIndex = 0
  let match

  while ((match = fenceRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      blocks.push({ type: 'prose', value: text.slice(lastIndex, match.index) })
    }
    blocks.push({
      type: 'code',
      lang: match[1] || '',
      value: (match[2] || '').replace(/\n$/, '')
    })
    lastIndex = fenceRegex.lastIndex
  }

  if (lastIndex < text.length) {
    blocks.push({ type: 'prose', value: text.slice(lastIndex) })
  }

  return (
    <div className="d-flex flex-column gap-2" style={{ fontSize: '0.88rem', lineHeight: 1.6 }}>
      {blocks.map((block, bIdx) => {
        if (block.type === 'code') {
          return <TutorCodeSnippet key={`code-${bIdx}`} lang={block.lang} code={block.value} />
        }
        const lines = block.value.split('\n')
        return (
          <div key={`prose-${bIdx}`} className="d-flex flex-column gap-1">
            {lines.map((line, lIdx) => {
              const trimmed = line.trim()
              if (!trimmed) return null
              const bulletMatch = trimmed.match(/^[-*•]\s+(.*)$/)
              const numMatch = trimmed.match(/^(\d+\.)\s+(.*)$/)
              const headingMatch = trimmed.match(/^#{1,4}\s+(.*)$/)

              if (headingMatch) {
                return (
                  <div key={lIdx} style={{ fontWeight: 700, color: 'var(--bs-link-color)', marginTop: '0.2rem' }}>
                    {renderInlineSegments(headingMatch[1])}
                  </div>
                )
              }
              if (bulletMatch) {
                return (
                  <div key={lIdx} className="d-flex align-items-start gap-2 ps-1">
                    <span aria-hidden="true" style={{ color: 'var(--bs-link-color)', fontWeight: 700 }}>•</span>
                    <span>{renderInlineSegments(bulletMatch[1])}</span>
                  </div>
                )
              }
              if (numMatch) {
                return (
                  <div key={lIdx} className="d-flex align-items-start gap-2 ps-1">
                    <span className="tabular-nums" style={{ color: 'var(--bs-link-color)', fontWeight: 700 }}>
                      {numMatch[1]}
                    </span>
                    <span>{renderInlineSegments(numMatch[2])}</span>
                  </div>
                )
              }
              return <p key={lIdx} className="mb-0">{renderInlineSegments(trimmed)}</p>
            })}
          </div>
        )
      })}
    </div>
  )
}

function AcademyTutorSidebar() {
  const {
    language,
    studyContext,
    tutorOpen,
    openTutor,
    closeTutor,
    pendingPrompt,
    clearPendingPrompt
  } = useAcademy()

  const isEn = language === 'en'
  const [messages, setMessages] = useState([])
  const [draft, setDraft] = useState('')
  const [includeCode, setIncludeCode] = useState(true)
  const [streaming, setStreaming] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [lastFailedQuestion, setLastFailedQuestion] = useState('')

  const inputRef = useRef(null)
  const scrollEndRef = useRef(null)
  const abortRef = useRef(null)
  const lastTopicRouteRef = useRef('')

  const activeTopicTitle = useMemo(() => {
    if (!studyContext) return isEn ? 'Softkhlome Academy' : 'Softkhlome Academy'
    if (studyContext.lessonTitle) return studyContext.lessonTitle
    if (studyContext.unitTitle) return studyContext.unitTitle
    if (studyContext.courseTitle) return studyContext.courseTitle
    if (studyContext.categoryTitle) return studyContext.categoryTitle
    return isEn ? 'Academy Catalog' : 'Mndandanda wa Academy'
  }, [studyContext, isEn])

  const activeContextBreadcrumb = useMemo(() => {
    if (!studyContext) return ''
    const parts = [studyContext.courseTitle, studyContext.unitTitle].filter(Boolean)
    if (studyContext.lessonTitle && parts.length > 0) {
      return `${parts[0]} · ${studyContext.lessonTitle}`
    }
    return parts.join(' · ') || studyContext.categoryTitle || activeTopicTitle
  }, [studyContext, activeTopicTitle])

  const hasAttachedCode = Boolean(studyContext?.activeCode || studyContext?.lessonCode)

  const quickPrompts = useMemo(() => {
    if (!studyContext || studyContext.pageType === 'home' || studyContext.pageType === 'licensing') {
      return isEn
        ? [
            'Which course should I start with as a complete beginner?',
            'How does the 4-Stage Learning Roadmap work?'
          ]
        : [
            'Ndiyambire ndi course iti ngati ndilibe chidziwitso chakale?',
            'Kodi dongosolo la Magawo 4 limagwira ntchito bwanji?'
          ]
    }
    if (studyContext.pageType === 'category') {
      return isEn
        ? [
            `Which course in ${studyContext.categoryTitle || 'this track'} should I take first?`,
            'What real jobs or projects can I build with these skills?'
          ]
        : [
            `Ndiyambire ndi course iti m’gulu la ${studyContext.categoryTitle || 'lino'}?`,
            'Ndi ntchito zanji zomwe ndingapange ndikaphunzira luso ili?'
          ]
    }
    if (studyContext.pageType === 'course' || studyContext.pageType === 'module') {
      return isEn
        ? [
            'Explain what this topic covers and why it matters in simple words.',
            'What should I make sure I understand before moving on?'
          ]
        : [
            'Ndifotokozereni m’mawu osavuta chomwe mutuwu ukuphunzitsa.',
            'Kodi ndikuyenera kumvetsa chiyani bwino ndisanapitirire?'
          ]
    }

    const prompts = isEn
      ? [
          'Explain this lesson concept in simple everyday words.',
          'Walk me through this code snippet line by line.',
          'Give me a small check-in question to test my understanding.'
        ]
      : [
          'Ndifotokozereni phunziro lino m’mawu osavuta.',
          'Ndifotokozereni momwe code iyi ikugwirira ntchito mzere uliwonse.',
          'Ndipatseni funso limodzi loona ngati ndamvetsa.'
        ]

    if (studyContext.lastRunError) {
      prompts.unshift(
        isEn
          ? 'Why did my code give this error and how do I fix it?'
          : 'Chifukwa chiyani code yanga yapereka vuto ili, ndipo ndikonze bwanji?'
      )
    }

    return prompts.slice(0, 3)
  }, [studyContext, isEn])

  // Record a subtle divider whenever the learner moves to a new lesson/course mid-chat
  useEffect(() => {
    const route = studyContext?.route || ''
    if (!route) return
    if (lastTopicRouteRef.current && lastTopicRouteRef.current !== route && messages.length > 0) {
      setMessages((prev) => {
        const lastMsg = prev[prev.length - 1]
        if (lastMsg?.role === 'divider' && lastMsg.route === route) return prev
        return [
          ...prev,
          {
            id: `div-${Date.now()}`,
            role: 'divider',
            route,
            text: activeTopicTitle
          }
        ]
      })
    }
    lastTopicRouteRef.current = route
  }, [studyContext?.route, activeTopicTitle, messages.length])

  useEffect(() => {
    if (!tutorOpen) return
    const timer = setTimeout(() => {
      inputRef.current?.focus()
    }, 180)
    return () => clearTimeout(timer)
  }, [tutorOpen])

  useEffect(() => {
    if (!tutorOpen) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeTutor()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [tutorOpen, closeTutor])

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, streaming, errorMsg])

  useEffect(() => {
    return () => {
      if (abortRef.current) abortRef.current.abort()
    }
  }, [])

  const sendQuestion = useCallback(
    async (rawText) => {
      const question = (rawText || '').trim()
      if (!question || streaming) return

      setErrorMsg('')
      setLastFailedQuestion('')
      setDraft('')

      const historyPayload = messages
        .filter((m) => (m.role === 'user' || m.role === 'assistant') && m.text.trim())
        .slice(-10)
        .map((m) => ({ role: m.role, text: m.text }))

      const userMsgId = `u-${Date.now()}`
      const assistantMsgId = `a-${Date.now() + 1}`

      setMessages((prev) => [
        ...prev,
        { id: userMsgId, role: 'user', text: question },
        { id: assistantMsgId, role: 'assistant', text: '' }
      ])
      setStreaming(true)

      const controller = new AbortController()
      abortRef.current = controller

      try {
        const response = await fetch('/api/academy/tutor', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            question,
            history: historyPayload,
            studyContext: {
              ...(studyContext || { pageType: 'academy', language }),
              language,
              includeCode
            }
          }),
          signal: controller.signal
        })

        const contentType = response.headers.get('content-type') || ''
        if (!response.ok || !contentType.includes('text/event-stream')) {
          let errMessage = isEn
            ? 'Could not reach the study tutor. Please try again.'
            : 'Sitinathe kulumikizana ndi Mphunzitsi. Yesaninso.'
          try {
            const jsonErr = await response.json()
            if (jsonErr?.error) errMessage = jsonErr.error
          } catch {
            // Keep fallback error text
          }
          throw new Error(errMessage)
        }

        const reader = response.body?.getReader()
        if (!reader) {
          throw new Error(isEn ? 'Empty stream from tutor endpoint.' : 'Palibe yankho lomwe labwera.')
        }

        const decoder = new TextDecoder()
        let buffer = ''
        let accumulated = ''

        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          buffer += decoder.decode(value, { stream: true })
          const events = buffer.split('\n\n')
          buffer = events.pop() || ''

          for (const evt of events) {
            const lines = evt.split('\n')
            for (const line of lines) {
              if (!line.startsWith('data: ')) continue
              const jsonRaw = line.slice(6).trim()
              if (!jsonRaw) continue
              let parsed
              try {
                parsed = JSON.parse(jsonRaw)
              } catch {
                continue
              }

              if (parsed.type === 'delta' && parsed.text) {
                accumulated += parsed.text
                setMessages((prev) =>
                  prev.map((m) => (m.id === assistantMsgId ? { ...m, text: accumulated } : m))
                )
              } else if (parsed.type === 'error') {
                throw new Error(parsed.message || 'Tutor response error.')
              }
            }
          }
        }
      } catch (err) {
        if (err?.name === 'AbortError') {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsgId && !m.text
                ? { ...m, text: isEn ? '(Stopped)' : '(Zayimitsidwa)' }
                : m
            )
          )
        } else {
          setMessages((prev) => prev.filter((m) => m.id !== assistantMsgId || Boolean(m.text)))
          setErrorMsg(
            err?.message ||
              (isEn ? 'Failed to get response from tutor.' : 'Yankho silinabwere bwino.')
          )
          setLastFailedQuestion(question)
        }
      } finally {
        abortRef.current = null
        setStreaming(false)
      }
    },
    [streaming, messages, studyContext, language, includeCode, isEn]
  )

  const handledPromptIdRef = useRef(0)

  // Handle direct "Ask Tutor" trigger buttons inside LessonPage or CodePlayground
  useEffect(() => {
    if (!pendingPrompt?.id || !pendingPrompt?.text || streaming) return
    if (handledPromptIdRef.current === pendingPrompt.id) return
    handledPromptIdRef.current = pendingPrompt.id
    const promptToRun = pendingPrompt.text
    const timer = setTimeout(() => {
      clearPendingPrompt()
      sendQuestion(promptToRun)
    }, 0)
    return () => clearTimeout(timer)
  }, [pendingPrompt, streaming, clearPendingPrompt, sendQuestion])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!draft.trim() || streaming) return
    sendQuestion(draft)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      if (draft.trim() && !streaming) {
        sendQuestion(draft)
      }
    }
  }

  const handleStop = () => {
    if (abortRef.current) abortRef.current.abort()
  }

  const handleClear = () => {
    if (abortRef.current) abortRef.current.abort()
    setMessages([])
    setErrorMsg('')
    setLastFailedQuestion('')
  }

  return (
    <>
      {/* Collapsed Floating Side-Rail Toggle */}
      {!tutorOpen && (
        <button
          type="button"
          onClick={() => openTutor()}
          aria-expanded={false}
          aria-controls="sk-academy-tutor-drawer"
          aria-label={isEn ? 'Open AI Study Tutor' : 'Tsegulani Mphunzitsi wa AI'}
          className="sk-tutor-rail-btn sk-cobalt-woven"
        >
          <i className="bi bi-chat-square-text" aria-hidden="true"></i>
          <span className="sk-tutor-rail-label">
            {isEn ? 'Study Tutor' : 'Mphunzitsi'}
          </span>
        </button>
      )}

      {/* Subtle Backdrop on Smaller Viewports */}
      {tutorOpen && (
        <div
          className="sk-tutor-backdrop d-lg-none"
          onClick={closeTutor}
          aria-hidden="true"
        />
      )}

      {/* Slide-Out Side-Rail Study Tutor Drawer */}
      <aside
        id="sk-academy-tutor-drawer"
        aria-label={isEn ? 'Softkhlome Academy AI Study Tutor' : 'Mphunzitsi wa AI wa Softkhlome Academy'}
        aria-hidden={!tutorOpen}
        className={`sk-tutor-drawer ${tutorOpen ? 'is-open' : ''}`.trim()}
      >
        {/* Woven Cobalt Drawer Header */}
        <div className="sk-cobalt-woven px-3 py-3 flex-shrink-0">
          <div className="d-flex align-items-center justify-content-between gap-2">
            <div className="d-flex align-items-center gap-2 min-w-0">
              <i className="bi bi-mortarboard-fill flex-shrink-0" style={{ color: '#7DD3FC', fontSize: '1.1rem' }} aria-hidden="true"></i>
              <div className="min-w-0">
                <div style={{ fontWeight: 800, fontSize: '0.96rem', color: '#FFFFFF', lineHeight: 1.2 }}>
                  {isEn ? 'Academy Study Tutor' : 'Mphunzitsi wa Academy'}
                </div>
                <div
                  className="text-truncate"
                  style={{ fontSize: '0.73rem', color: 'rgba(255,255,255,0.82)' }}
                  title={activeContextBreadcrumb}
                >
                  {activeContextBreadcrumb}
                </div>
              </div>
            </div>

            <div className="d-flex align-items-center gap-1 flex-shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleClear}
                  title={isEn ? 'Clear chat' : 'Fufutani zokambirana'}
                  aria-label={isEn ? 'Clear chat' : 'Fufutani zokambirana'}
                  className="btn btn-brand-outline-light btn-sm p-1"
                  style={{ minWidth: '34px', minHeight: '34px' }}
                >
                  <i className="bi bi-arrow-counterclockwise" aria-hidden="true"></i>
                </button>
              )}
              <button
                type="button"
                onClick={closeTutor}
                aria-label={isEn ? 'Collapse tutor sidebar' : 'Pindani mphunzitsi'}
                className="btn btn-brand-outline-light btn-sm p-1"
                style={{ minWidth: '34px', minHeight: '34px' }}
              >
                <i className="bi bi-x-lg" aria-hidden="true"></i>
              </button>
            </div>
          </div>
        </div>

        {/* Unboxed Live Study Context Strip */}
        <div
          className="px-3 py-2 flex-shrink-0"
          style={{
            backgroundColor: 'var(--bg-surface-soft)',
            borderBottom: '1px solid var(--bs-border-color)',
            fontSize: '0.77rem'
          }}
        >
          <div className="d-flex align-items-center justify-content-between gap-2">
            <span className="text-truncate" style={{ fontWeight: 700, color: 'var(--bs-link-color)' }}>
              {isEn ? 'Active Topic:' : 'Mutu Wapano:'}{' '}
              <span style={{ color: 'var(--bs-body-color)', fontWeight: 600 }}>{activeTopicTitle}</span>
            </span>
            {studyContext?.lastRunError && (
              <span className="flex-shrink-0" style={{ color: 'var(--color-danger)', fontWeight: 700 }}>
                <i className="bi bi-exclamation-triangle-fill me-1" aria-hidden="true"></i>
                {isEn ? 'Error active' : 'Vuto lilipo'}
              </span>
            )}
          </div>

          {hasAttachedCode && (
            <label className="d-inline-flex align-items-center gap-2 mt-1 mb-0" style={{ cursor: 'pointer', color: 'var(--bs-secondary-color)' }}>
              <input
                type="checkbox"
                checked={includeCode}
                onChange={(e) => setIncludeCode(e.target.checked)}
                style={{ accentColor: '#004CF6' }}
              />
              <span>
                {isEn
                  ? 'Include current lesson & editor code snippet'
                  : 'Phatikizani code ya phunziro ndi ya m’malo oyesera'}
              </span>
            </label>
          )}
        </div>

        {/* Conversation Thread */}
        <div className="flex-grow-1 overflow-y-auto px-3 py-3 d-flex flex-column gap-3">
          {messages.length === 0 ? (
            <div className="d-flex flex-column gap-3 my-auto py-2">
              <div>
                <div
                  className="mb-1"
                  style={{
                    fontSize: '0.73rem',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: 'var(--bs-link-color)'
                  }}
                >
                  {isEn ? 'Welcome to Softkhlome Academy' : 'Takulandirani ku Softkhlome Academy'}
                </div>
                <div style={{ fontWeight: 800, fontSize: '1.02rem', color: 'var(--bs-body-color)' }} className="mb-1">
                  {isEn ? 'Stuck on a concept or line of code?' : 'Mwakhoma pa phunziro kapena code?'}
                </div>
                <p className="mb-0" style={{ fontSize: '0.86rem', color: 'var(--bs-secondary-color)', lineHeight: 1.58 }}>
                  {isEn
                    ? `Learn online from anywhere in the world. Ask anything about "${activeTopicTitle}" and I will explain it using your active lesson and live editor code.`
                    : `Phunzirani pa intaneti kuchokera kulikonse padziko lapansi. Funsani chilichonse chokhudza "${activeTopicTitle}" kuti ndikufotokozereni molondola.`}
                </p>
              </div>

              <div className="pt-2 sk-hairline-top">
                <div
                  className="mb-2"
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: 'var(--bs-secondary-color)'
                  }}
                >
                  {isEn ? 'Suggested Questions for This Topic' : 'Mafunso Oyenera Mutu Uno'}
                </div>
                <div className="d-flex flex-column gap-2">
                  {quickPrompts.map((promptText, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => sendQuestion(promptText)}
                      className="text-start p-2 rounded-2 d-flex align-items-center justify-content-between gap-2"
                      style={{
                        border: '1px solid var(--bs-border-color)',
                        backgroundColor: 'var(--bs-secondary-bg)',
                        color: 'var(--bs-body-color)',
                        fontSize: '0.83rem',
                        fontWeight: 600,
                        cursor: 'pointer'
                      }}
                    >
                      <span>{promptText}</span>
                      <i className="bi bi-arrow-right flex-shrink-0" style={{ color: 'var(--bs-link-color)' }} aria-hidden="true"></i>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            messages.map((msg) => {
              if (msg.role === 'divider') {
                return (
                  <div
                    key={msg.id}
                    className="text-center py-1"
                    style={{
                      fontSize: '0.73rem',
                      fontWeight: 700,
                      color: 'var(--bs-secondary-color)',
                      borderTop: '1px dashed var(--bs-border-color)',
                      borderBottom: '1px dashed var(--bs-border-color)'
                    }}
                  >
                    {isEn ? 'Topic switched:' : 'Mutu wasintha:'} {msg.text}
                  </div>
                )
              }

              const isUser = msg.role === 'user'
              return (
                <div
                  key={msg.id}
                  className={`d-flex flex-column ${isUser ? 'align-items-end' : 'align-items-start'}`}
                >
                  <div
                    className="px-3 py-2 rounded-3"
                    style={{
                      maxWidth: isUser ? '86%' : '100%',
                      backgroundColor: isUser ? '#004CF6' : 'var(--bs-secondary-bg)',
                      color: isUser ? '#FFFFFF' : 'var(--bs-body-color)',
                      border: isUser ? 'none' : '1px solid var(--bs-border-color)',
                      fontSize: '0.88rem'
                    }}
                  >
                    {isUser ? (
                      <div style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</div>
                    ) : msg.text ? (
                      <TutorMessageContent text={msg.text} />
                    ) : (
                      <div className="d-flex align-items-center gap-2" style={{ color: 'var(--bs-secondary-color)', fontSize: '0.84rem' }}>
                        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                        <span>{isEn ? 'Reading your lesson context…' : 'Ndikuwerenga phunziro lanu…'}</span>
                      </div>
                    )}
                  </div>
                </div>
              )
            })
          )}

          {errorMsg && (
            <div
              role="alert"
              className="p-2 rounded-2 d-flex flex-column gap-2"
              style={{
                backgroundColor: 'rgba(var(--color-danger-rgb), 0.1)',
                border: '1px solid rgba(var(--color-danger-rgb), 0.42)',
                color: 'var(--color-danger)',
                fontSize: '0.82rem'
              }}
            >
              <div className="d-flex align-items-start gap-2">
                <i className="bi bi-exclamation-circle-fill flex-shrink-0 mt-1" aria-hidden="true"></i>
                <span>{errorMsg}</span>
              </div>
              {lastFailedQuestion && (
                <div>
                  <button
                    type="button"
                    onClick={() => sendQuestion(lastFailedQuestion)}
                    className="btn btn-brand-outline btn-sm py-1 px-2"
                    style={{ minHeight: '28px', fontSize: '0.75rem' }}
                  >
                    {isEn ? 'Try Again' : 'Yesaninso'}
                  </button>
                </div>
              )}
            </div>
          )}

          <div ref={scrollEndRef} />
        </div>

        {/* Question Composer */}
        <form
          onSubmit={handleSubmit}
          className="p-3 flex-shrink-0"
          style={{
            backgroundColor: 'var(--bg-surface-soft)',
            borderTop: '1px solid var(--bs-border-color)'
          }}
        >
          <div className="d-flex align-items-end gap-2">
            <textarea
              ref={inputRef}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={2}
              maxLength={2000}
              placeholder={
                isEn
                  ? `Ask about "${activeTopicTitle}" or paste a snippet…`
                  : `Funsani za "${activeTopicTitle}" kapena code iyi…`
              }
              aria-label={isEn ? 'Ask a study question' : 'Lembani funso lanu'}
              className="form-control"
              style={{
                fontSize: '0.86rem',
                resize: 'none',
                minHeight: '46px',
                maxHeight: '120px'
              }}
            />

            {streaming ? (
              <button
                type="button"
                onClick={handleStop}
                className="btn btn-brand-outline flex-shrink-0"
                style={{ minHeight: '46px', paddingInline: '0.9rem' }}
                title={isEn ? 'Stop generating' : 'Imitsani'}
              >
                <i className="bi bi-stop-fill" style={{ color: 'var(--color-danger)' }} aria-hidden="true"></i>
                <span className="visually-hidden">{isEn ? 'Stop' : 'Imitsani'}</span>
              </button>
            ) : (
              <button
                type="submit"
                disabled={!draft.trim()}
                className="btn btn-accent flex-shrink-0"
                style={{ minHeight: '46px', paddingInline: '0.95rem' }}
                title={isEn ? 'Send question' : 'Tumizani funso'}
              >
                <i className="bi bi-send-fill" aria-hidden="true"></i>
                <span className="visually-hidden">{isEn ? 'Send' : 'Tumizani'}</span>
              </button>
            )}
          </div>
          <div className="d-flex justify-content-between align-items-center mt-1" style={{ fontSize: '0.7rem', color: 'var(--bs-secondary-color)' }}>
            <span>{isEn ? 'Enter to send · Shift+Enter for new line' : 'Kanikizani Enter kuti mutumize'}</span>
          </div>
        </form>
      </aside>
    </>
  )
}

export default AcademyTutorSidebar
