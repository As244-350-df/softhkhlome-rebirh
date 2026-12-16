import React, { useState, useEffect } from 'react'
import {
  runJavaScriptSandboxed,
  runPythonSandboxed,
  runCompiledOrServerLangSimulated,
  buildHtmlPreviewDoc,
  runSqlSandboxed
} from '../../utils/codeRunner'
import { useToast } from '../../context/toastContext'
import { useAcademy } from '../../context/academyContext'
import { getAcademyUi } from '../../data/academy/uiTranslations'

const SANDBOX_LABELS = {
  javascript: 'JavaScript Runtime',
  typescript: 'TypeScript Runtime',
  python: 'Python 3 Runtime',
  sql: 'Relational SQL Engine',
  html: 'HTML5 Live Preview',
  css: 'CSS3 Live Preview',
  bootstrap: 'Bootstrap 5 Live Preview',
  react: 'React UI Preview',
  c: 'C99 Runtime',
  cpp: 'C++20 Runtime',
  java: 'Java Runtime',
  php: 'PHP 8 Runtime'
}

function CodePlayground({
  initialCode = '',
  sandboxType = 'javascript',
  title = 'Yesezani Kulemba Code Pano (Interactive Code Lab)',
  solutionCode = ''
}) {
  const [code, setCode] = useState(initialCode)
  const [running, setRunning] = useState(false)
  const [result, setResult] = useState(null)
  const isPreviewMode = ['html', 'css', 'bootstrap', 'react'].includes(sandboxType)
  const isSql = sandboxType === 'sql'

  const [previewDoc, setPreviewDoc] = useState(() =>
    ['html', 'css', 'bootstrap', 'react'].includes(sandboxType)
      ? buildHtmlPreviewDoc(initialCode, sandboxType)
      : ''
  )
  const [viewportMode, setViewportMode] = useState('desktop')
  const [showSolution, setShowSolution] = useState(false)
  const [consoleLogs, setConsoleLogs] = useState([])
  const { showToast } = useToast()
  const { language, updateLiveCodeContext, openTutor } = useAcademy()
  const ui = getAcademyUi(language)

  useEffect(() => {
    const outSummary = result?.output
      ? result.output.map((entry) => entry.text).filter(Boolean).slice(0, 8).join('\n')
      : ''
    updateLiveCodeContext({
      sandboxType,
      activeCode: code,
      lastRunError: result?.error || '',
      lastRunOutput: outSummary
    })
  }, [code, sandboxType, result, updateLiveCodeContext])

  useEffect(() => {
    if (!isPreviewMode) return undefined
    const handleMsg = (event) => {
      if (event.data && event.data.source === 'softkhlome-preview') {
        setConsoleLogs((prev) => [...prev.slice(-19), { type: event.data.type, text: event.data.text }])
      }
    }
    window.addEventListener('message', handleMsg)
    return () => window.removeEventListener('message', handleMsg)
  }, [isPreviewMode])

  const handleRun = async () => {
    setRunning(true)
    setResult(null)
    setConsoleLogs([])

    try {
      if (isPreviewMode) {
        setPreviewDoc(buildHtmlPreviewDoc(code, sandboxType))
        setRunning(false)
        return
      }

      if (isSql) {
        const res = runSqlSandboxed(code)
        setResult(res)
        setRunning(false)
        return
      }

      if (sandboxType === 'python') {
        const res = runPythonSandboxed(code)
        setResult(res)
        setRunning(false)
        return
      }

      if (sandboxType === 'javascript' || sandboxType === 'typescript') {
        const res = await runJavaScriptSandboxed(code, sandboxType === 'typescript')
        setResult(res)
        setRunning(false)
        return
      }

      const simRes = runCompiledOrServerLangSimulated(code, sandboxType)
      setResult(simRes)
    } catch (err) {
      setResult({ ok: false, output: [], error: err.message || 'Zolakwika zapezeka.' })
    } finally {
      setRunning(false)
    }
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      showToast({
        type: 'success',
        title: language === 'en' ? 'Code Copied' : 'Code Yakoperedwa!',
        message: language === 'en' ? 'You can now paste it wherever you need.' : 'Tsopano mutha kuimata (Paste) komwe mukufuna.'
      })
    } catch {
      showToast({
        type: 'error',
        title: language === 'en' ? 'Copy failed' : 'Kukopera kwalephereka',
        message: language === 'en' ? 'Select the code manually and press Ctrl+C.' : 'Sankhani code ndi manja ndikukanikiza Ctrl+C.'
      })
    }
  }

  const handleReset = () => {
    setCode(initialCode)
    setResult(null)
    setConsoleLogs([])
    if (isPreviewMode) {
      setPreviewDoc(buildHtmlPreviewDoc(initialCode, sandboxType))
    }
  }

  const handleSqlSample = (sampleSql) => {
    setCode(sampleSql)
    setResult(runSqlSandboxed(sampleSql))
  }

  const lineCount = Math.max(4, code.split('\n').length)

  return (
    <div
      className="rounded-3 overflow-hidden my-3"
      style={{
        maxWidth: '100%',
        backgroundColor: 'var(--bs-secondary-bg)',
        border: '1px solid var(--bs-border-color)',
        boxShadow: 'var(--shadow-sm)'
      }}
    >
      {/* Top Toolbar */}
      <div
        className="d-flex flex-wrap align-items-center justify-content-between gap-2 px-3 py-2"
        style={{
          backgroundColor: 'var(--bg-surface-soft)',
          borderBottom: '1px solid var(--bs-border-color)'
        }}
      >
        <div className="d-flex align-items-center gap-2" style={{ minWidth: 0 }}>
          <i className="bi bi-code-square flex-shrink-0" style={{ color: 'var(--bs-link-color)' }}></i>
          <span className="text-truncate" style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--bs-body-color)' }}>
            {title}
          </span>
          <span className="d-none d-md-inline flex-shrink-0" style={{ fontSize: '0.78rem', color: 'var(--bs-secondary-color)' }}>
            · {SANDBOX_LABELS[sandboxType] || sandboxType.toUpperCase()}
          </span>
        </div>

        <div className="d-flex flex-wrap align-items-center gap-2">
          {isPreviewMode && (
            <div className="segmented-control" role="group" aria-label="Preview viewport width">
              <button
                type="button"
                onClick={() => setViewportMode('desktop')}
                className={`segmented-tab py-1 px-2 ${viewportMode === 'desktop' ? 'active' : ''}`}
                style={{ fontSize: '0.76rem' }}
              >
                Desktop
              </button>
              <button
                type="button"
                onClick={() => setViewportMode('mobile')}
                className={`segmented-tab py-1 px-2 ${viewportMode === 'mobile' ? 'active' : ''}`}
                style={{ fontSize: '0.76rem' }}
              >
                Mobile
              </button>
            </div>
          )}

          {solutionCode && (
            <button
              type="button"
              onClick={() => setShowSolution((prev) => !prev)}
              className="btn btn-brand-outline btn-sm py-1 px-2"
              style={{ minHeight: '32px', fontSize: '0.78rem' }}
            >
              <i className="bi bi-lightbulb"></i>
              <span>{showSolution ? ui.hideAnswer : ui.showAnswer}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="btn btn-brand-outline btn-sm py-1 px-2"
            style={{ minHeight: '32px', fontSize: '0.78rem' }}
            title="Copy code"
          >
            <i className="bi bi-clipboard"></i>
            <span>Copy</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="btn btn-brand-outline btn-sm py-1 px-2"
            style={{ minHeight: '32px', fontSize: '0.78rem' }}
            title="Reset code"
          >
            <i className="bi bi-arrow-counterclockwise"></i>
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={() =>
              openTutor(
                language === 'en'
                  ? 'Walk me through how this code snippet works step by step.'
                  : 'Chonde ndifotokozereni momwe code iyi ikugwirira ntchito sitepe ndi sitepe.'
              )
            }
            className="btn btn-brand-outline btn-sm py-1 px-2"
            style={{ minHeight: '32px', fontSize: '0.78rem' }}
            title={language === 'en' ? 'Ask AI Tutor about this code' : 'Funsani Mphunzitsi za code iyi'}
          >
            <i className="bi bi-chat-square-text" style={{ color: 'var(--bs-link-color)' }}></i>
            <span>{language === 'en' ? 'Ask Tutor' : 'Funsani Tutor'}</span>
          </button>

          <button
            type="button"
            onClick={handleRun}
            disabled={running}
            className="btn btn-brand-accent btn-sm py-1 px-3"
            style={{ minHeight: '32px', fontSize: '0.8rem' }}
          >
            <i className="bi bi-play-fill"></i>
            <span>{running ? ui.runningBtn : ui.runCodeBtn}</span>
          </button>
        </div>
      </div>

      {/* SQL Quick Pre-Seeded Dataset Switchers */}
      {isSql && (
        <div
          className="px-3 py-2 d-flex flex-wrap align-items-center gap-2"
          style={{
            backgroundColor: 'var(--bg-surface-alt)',
            borderBottom: '1px solid var(--border-subtle)',
            fontSize: '0.78rem'
          }}
        >
          <span style={{ fontWeight: 700, color: 'var(--text-main)' }}>
            {language === 'en' ? 'Seeded Tables:' : 'Ma Table Okonzedwa:'}
          </span>
          <button
            type="button"
            onClick={() => handleSqlSample('SELECT * FROM ophunzira ORDER BY mphambu DESC;')}
            className="segmented-tab py-1 px-2"
            style={{ fontSize: '0.75rem', border: '1px solid var(--border-subtle)' }}
          >
            ophunzira
          </button>
          <button
            type="button"
            onClick={() => handleSqlSample('SELECT katundu, mtengo_mwk, mzinda FROM malonda ORDER BY mtengo_mwk DESC;')}
            className="segmented-tab py-1 px-2"
            style={{ fontSize: '0.75rem', border: '1px solid var(--border-subtle)' }}
          >
            malonda
          </button>
          <button
            type="button"
            onClick={() => handleSqlSample('SELECT * FROM zaulimi WHERE boma = "Dedza" OR boma = "Kasungu";')}
            className="segmented-tab py-1 px-2"
            style={{ fontSize: '0.75rem', border: '1px solid var(--border-subtle)' }}
          >
            zaulimi
          </button>
        </div>
      )}

      {/* Editor + Output Workspace */}
      <div className="row g-0">
        <div className={isPreviewMode ? 'col-lg-6' : 'col-12'}>
          <div className="position-relative">
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
              aria-label="Code editor"
              rows={Math.min(16, Math.max(6, lineCount + 1))}
              className="w-100 border-0 p-3"
              style={{
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
                fontSize: '0.88rem',
                lineHeight: 1.55,
                backgroundColor: '#0A1022',
                color: '#F1F5F9',
                resize: 'vertical',
                display: 'block',
                outline: 'none'
              }}
            />
          </div>
        </div>

        {/* HTML/CSS/Bootstrap/React Sandboxed Live Preview */}
        {isPreviewMode && (
          <div
            className="col-lg-6 d-flex flex-column align-items-center justify-content-start p-2"
            style={{
              backgroundColor: 'var(--bg-surface-soft)',
              borderLeft: '1px solid var(--border-subtle)',
              minHeight: '240px'
            }}
          >
            <iframe
              title="Live HTML Preview"
              sandbox="allow-scripts"
              srcDoc={previewDoc}
              style={{
                width: viewportMode === 'mobile' ? '375px' : '100%',
                maxWidth: '100%',
                minHeight: '240px',
                height: '100%',
                border: '1px solid var(--border-subtle)',
                borderRadius: '8px',
                backgroundColor: '#ffffff'
              }}
            />
            {consoleLogs.length > 0 && (
              <div className="w-100 mt-2 p-2 rounded-2" style={{ backgroundColor: '#060913', color: '#7DD3FC', fontSize: '0.78rem', fontFamily: 'var(--font-mono)' }}>
                {consoleLogs.map((l, idx) => (
                  <div key={idx}>{l.text}</div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Solution Panel (when toggled) */}
      {showSolution && solutionCode && (
        <div
          className="p-3"
          style={{
            backgroundColor: 'var(--bg-surface-alt)',
            borderTop: '1px solid var(--border-subtle)'
          }}
        >
          <div className="d-flex align-items-center justify-content-between mb-2">
            <strong style={{ fontSize: '0.84rem', color: 'var(--color-primary)' }}>
              {language === 'en' ? 'Reference Solution:' : 'Yankho Loyenera (Solution):'}
            </strong>
            <button
              type="button"
              onClick={() => setCode(solutionCode)}
              className="btn btn-brand-primary btn-sm py-1 px-2"
              style={{ minHeight: '28px', fontSize: '0.76rem' }}
            >
              {language === 'en' ? 'Load into Editor' : 'Lowetsani mu Editor'}
            </button>
          </div>
          <pre
            className="p-2 rounded-2 mb-0"
            style={{
              backgroundColor: '#0A1022',
              color: '#f8fafc',
              fontSize: '0.82rem',
              overflowX: 'auto'
            }}
          >
            {solutionCode}
          </pre>
        </div>
      )}

      {/* Console / SQL Table Output */}
      {!isPreviewMode && result && (
        <div
          className="p-3"
          style={{
            backgroundColor: '#060913',
            color: '#f1f5f9',
            borderTop: '1px solid var(--border-subtle)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.84rem'
          }}
        >
          <div className="d-flex align-items-center justify-content-between mb-2" style={{ fontSize: '0.76rem', color: '#94a3b8' }}>
            <span>{language === 'en' ? 'CONSOLE OUTPUT' : 'ZOTSATIRA (OUTPUT)'}</span>
            {typeof result.durationMs === 'number' && (
              <span className="tabular-nums">{result.durationMs} ms</span>
            )}
          </div>

          {result.error && (
            <div
              className="p-2 rounded-2 mb-2 d-flex flex-wrap align-items-center justify-content-between gap-2"
              style={{
                backgroundColor: 'rgba(248, 113, 113, 0.14)',
                border: '1px solid rgba(248, 113, 113, 0.42)',
                color: '#FECACA'
              }}
            >
              <div>
                <strong>{language === 'en' ? 'Error: ' : 'Zolakwika (Error): '}</strong>
                {result.error}
              </div>
              <button
                type="button"
                onClick={() =>
                  openTutor(
                    language === 'en'
                      ? 'Why did my code give this error and how should I fix it?'
                      : 'Chifukwa chiyani code yanga yapereka vuto ili, ndipo ndikonze bwanji?'
                  )
                }
                className="btn btn-brand-outline-light btn-sm py-1 px-2"
                style={{ minHeight: '28px', fontSize: '0.75rem' }}
              >
                <i className="bi bi-chat-square-text"></i>
                <span>{language === 'en' ? 'Explain Error' : 'Fotokozani Vuto'}</span>
              </button>
            </div>
          )}

          {/* SQL Table Result */}
          {isSql && result.rows && result.columns && result.columns.length > 0 && (
            <div className="table-responsive mb-2">
              <table className="table table-sm table-dark mb-0" style={{ fontSize: '0.82rem' }}>
                <thead>
                  <tr>
                    {result.columns.map((col) => (
                      <th key={col}>{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {result.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {result.columns.map((col) => (
                        <td key={col}>{row[col] !== undefined && row[col] !== null ? String(row[col]) : 'NULL'}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {isSql && result.message && (
            <div style={{ color: '#93c5fd' }}>{result.message}</div>
          )}

          {/* Console Log Lines */}
          {!isSql && result.output && result.output.length > 0 && (
            <div className="d-flex flex-column gap-1">
              {result.output.map((entry, idx) => (
                <div
                  key={idx}
                  style={{
                    color: entry.type === 'warn' ? '#fcd34d' : entry.type === 'info' ? '#93c5fd' : '#e2e8f0',
                    whiteSpace: 'pre-wrap'
                  }}
                >
                  {entry.text}
                </div>
              ))}
            </div>
          )}

          {!isSql && !result.error && (!result.output || result.output.length === 0) && (
            <div style={{ color: '#94a3b8' }}>
              {language === 'en'
                ? '(Program executed cleanly with no print/console output)'
                : '(Pulogalamu yayenda bwino popanda print/console.log)'}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default CodePlayground
