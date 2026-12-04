import React, { useState } from 'react'
import FormattedText from './FormattedText'
import ConceptDiagram from './ConceptDiagram'
import CodePlayground from './CodePlayground'
import { useToast } from '../../context/toastContext'
import { getAcademyUi } from '../../data/academy/uiTranslations'

export function SimplifiedExplanationBlock({ component = {}, language = 'ny' }) {
  const isEn = language === 'en'
  const ui = getAcademyUi(language)
  const whatIsIt = component.whatIsIt || component.definition || component.summary || ''
  const realLifeAnalogy = component.realLifeAnalogy || component.analogy || ''
  const steps = Array.isArray(component.steps) ? component.steps : []
  const keyTakeaway = component.keyTakeaway || ''

  return (
    <section
      id={component.sectionId || 'sec-visual-guide'}
      className="card overflow-hidden mb-4"
    >
      <div className="sk-cobalt-woven sk-card-cobalt-head d-flex align-items-center justify-content-between">
        <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          {ui.visualFigureLabel}
        </span>
        <i className="bi bi-diagram-3" style={{ color: '#7DD3FC', fontSize: '1.05rem' }}></i>
      </div>
      <div className="p-4">
        <div className="mb-3">
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }} className="mb-0">
            {component.title || ui.beginnerGuideHeading}
          </h2>
        </div>

      {(whatIsIt || realLifeAnalogy) && (
        <div className="row g-3 mb-3">
          {whatIsIt && (
            <div className={realLifeAnalogy ? 'col-md-6' : 'col-12'}>
              <div
                className="p-3 rounded-3 h-100"
                style={{
                  backgroundColor: 'var(--bg-surface-soft)',
                  border: '1px solid var(--border-subtle)'
                }}
              >
                <div
                  style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--color-primary)' }}
                  className="mb-1"
                >
                  {component.whatIsItLabel || ui.whatIsItLabel}
                </div>
                <div style={{ fontSize: '0.92rem', color: 'var(--text-main)' }}>
                  <FormattedText text={whatIsIt} />
                </div>
              </div>
            </div>
          )}

          {realLifeAnalogy && (
            <div className={whatIsIt ? 'col-md-6' : 'col-12'}>
              <div
                className="p-3 rounded-3 h-100"
                style={{
                  backgroundColor: 'var(--bg-surface-soft)',
                  border: '1px solid var(--border-subtle)'
                }}
              >
                <div
                  style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--color-accent)' }}
                  className="mb-1"
                >
                  {component.analogyLabel || ui.analogyLabel}
                </div>
                <div style={{ fontSize: '0.92rem', color: 'var(--text-main)' }}>
                  <FormattedText text={realLifeAnalogy} />
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {steps.length > 0 && (
        <div className={keyTakeaway ? 'mb-3' : 'mb-0'}>
          <div
            style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--text-subtle)' }}
            className="mb-2"
          >
            {ui.howItWorksLabel}
          </div>
          <div className="row g-2">
            {steps.map((stepText, idx) => (
              <div key={idx} className="col-md-4">
                <div
                  className="p-3 rounded-3 h-100"
                  style={{
                    backgroundColor: 'var(--bs-body-bg)',
                    border: '1px solid var(--bs-border-color)'
                  }}
                >
                  <div
                    className="tabular-nums mb-1"
                    style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-primary)' }}
                  >
                    {isEn ? `STEP ${idx + 1}` : `SITEPE ${idx + 1}`}
                  </div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                    <FormattedText text={stepText} inline />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {keyTakeaway && (
        <div
          className="p-3 rounded-3"
          style={{
            backgroundColor: 'var(--bg-surface-soft)',
            border: '1px solid var(--border-accent)',
            fontSize: '0.88rem',
            color: 'var(--text-main)'
          }}
        >
          <strong style={{ color: 'var(--color-primary)' }}>
            {isEn ? 'Beginner Takeaway:' : 'Mfundo Yofunika:'}{' '}
          </strong>
          <FormattedText text={keyTakeaway} inline />
        </div>
      )}
      </div>
    </section>
  )
}

export function BeginnerFlowDiagramBlock({ component = {}, language = 'ny' }) {
  const isEn = language === 'en'
  const [selectedStep, setSelectedStep] = useState(0)

  if (component.guide && component.guide.diagramType) {
    return (
      <div className="mb-4">
        <ConceptDiagram guide={component.guide} language={language} />
      </div>
    )
  }

  const steps = Array.isArray(component.steps) ? component.steps : []
  if (steps.length === 0) return null

  return (
    <div
      className="surface-card p-3 p-md-4 mb-4"
      style={{ backgroundColor: 'var(--bg-surface-soft)' }}
    >
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
        <div>
          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--color-primary)' }}>
            {isEn ? 'INTERACTIVE FLOW DIAGRAM' : 'CHITHUNZI CHA NDONDOMEKO'}
          </div>
          <h3 className="mb-0" style={{ fontSize: '1.05rem', fontWeight: 800 }}>
            {component.title || (isEn ? 'How It Flows Step by Step' : 'Mmene Zikuyendera Sitepe ndi Sitepe')}
          </h3>
        </div>
        {component.subtitle && (
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            {component.subtitle}
          </span>
        )}
      </div>

      <div className="d-flex flex-column flex-md-row align-items-stretch align-items-md-center gap-2">
        {steps.map((node, idx) => {
          const isSelected = selectedStep === idx
          const isMiddleHighlight = isSelected && node.highlight !== false
          return (
            <React.Fragment key={idx}>
              <button
                type="button"
                onClick={() => setSelectedStep(idx)}
                className={`p-3 rounded-3 flex-fill text-start ${isMiddleHighlight ? 'sk-cobalt-woven' : ''}`}
                style={{
                  backgroundColor: isMiddleHighlight ? undefined : 'var(--bs-secondary-bg)',
                  color: isMiddleHighlight ? '#FFFFFF' : 'var(--text-main)',
                  border: isSelected
                    ? '2px solid var(--color-primary)'
                    : '1px solid var(--bs-border-color)',
                  cursor: 'pointer'
                }}
              >
                <div
                  className="tabular-nums"
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    color: isMiddleHighlight ? '#FFFFFF' : 'var(--color-primary)'
                  }}
                >
                  {node.tag || (isEn ? `STEP ${idx + 1}` : `SITEPE ${idx + 1}`)}
                </div>
                <div style={{ fontWeight: 800, fontSize: '0.92rem' }} className="mt-1">
                  {node.label}
                </div>
                {node.detail && (
                  <div
                    className="mt-1"
                    style={{
                      fontSize: '0.82rem',
                      color: isMiddleHighlight ? 'rgba(255,255,255,0.92)' : 'var(--text-muted)'
                    }}
                  >
                    {node.detail}
                  </div>
                )}
              </button>
              {idx < steps.length - 1 && (
                <div className="d-flex align-items-center justify-content-center py-1" aria-hidden="true">
                  <svg width="26" height="18" viewBox="0 0 26 18" fill="none">
                    <path
                      d="M2 9H22M22 9L16 3M22 9L16 15"
                      stroke={selectedStep >= idx ? '#FF5A36' : 'var(--color-primary)'}
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </React.Fragment>
          )
        })}
      </div>
    </div>
  )
}

export function BeginnerCodeBlock({ component = {}, language = 'ny' }) {
  const isEn = language === 'en'
  const ui = getAcademyUi(language)
  const { showToast } = useToast()
  const [selectedLine, setSelectedLine] = useState(0)

  const codeText = String(component.code || '')
  if (!codeText.trim()) return null

  const lines = codeText.split('\n')
  const lineByLine = Array.isArray(component.lineByLine) ? component.lineByLine : []
  const sandboxType = component.sandboxType || component.language || 'javascript'
  const interactive = component.interactive !== false && !component.staticOnly
  const showLineInspector = component.showLineInspector !== false && lineByLine.length > 0

  const handleCopyStatic = async () => {
    try {
      await navigator.clipboard.writeText(codeText)
      showToast({
        type: 'success',
        title: isEn ? 'Code Copied' : 'Code Yakoperedwa!',
        message: isEn ? 'Ready to paste into your editor.' : 'Tsopano mutha kuimata (Paste) komwe mukufuna.'
      })
    } catch {
      showToast({
        type: 'error',
        title: isEn ? 'Copy Failed' : 'Kukopera kwalephereka',
        message: isEn ? 'Select the code and press Ctrl+C.' : 'Sankhani code ndi manja ndikukanikiza Ctrl+C.'
      })
    }
  }

  return (
    <section id={component.sectionId} className="mb-4">
      {component.heading && (
        <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }} className="mb-2">
          {component.heading}
        </h2>
      )}

      {interactive ? (
        <CodePlayground
          key={component.id || `${sandboxType}-${lines.length}`}
          initialCode={codeText}
          sandboxType={sandboxType}
          title={component.title || (isEn ? 'Try Live Code' : 'Yesezani Code')}
          solutionCode={component.solutionCode || ''}
        />
      ) : (
        <div
          className="rounded-3 overflow-hidden my-3"
          style={{
            backgroundColor: '#0b1324',
            border: '1px solid var(--bs-border-color)'
          }}
        >
          <div
            className="d-flex align-items-center justify-content-between px-3 py-2"
            style={{
              backgroundColor: 'rgba(255,255,255,0.04)',
              borderBottom: '1px solid rgba(255,255,255,0.08)'
            }}
          >
            <span style={{ color: '#e2e8f0', fontWeight: 700, fontSize: '0.84rem' }}>
              {component.title || sandboxType.toUpperCase()}
            </span>
            <button
              type="button"
              onClick={handleCopyStatic}
              className="btn btn-sm btn-brand-outline-light py-1 px-2"
              style={{ minHeight: '28px', fontSize: '0.76rem' }}
            >
              <i className="bi bi-clipboard"></i>
              <span>{isEn ? 'Copy' : 'Kopera'}</span>
            </button>
          </div>
          <div className="p-3" style={{ overflowX: 'auto' }}>
            {lines.map((lineText, idx) => {
              const active = idx === selectedLine && showLineInspector
              return (
                <div
                  key={idx}
                  onClick={() => setSelectedLine(idx)}
                  className="d-flex align-items-start gap-3 px-2 py-1 rounded-1"
                  style={{
                    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                    fontSize: '0.85rem',
                    backgroundColor: active ? 'rgba(0, 76, 246, 0.28)' : 'transparent',
                    color: '#f8fafc',
                    cursor: showLineInspector ? 'pointer' : 'default'
                  }}
                >
                  <span
                    className="tabular-nums user-select-none"
                    style={{ minWidth: '2ch', color: '#64748b', textAlign: 'right' }}
                  >
                    {idx + 1}
                  </span>
                  <span style={{ whiteSpace: 'pre' }}>{lineText || ' '}</span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {(showLineInspector || component.expectedOutput) && (
        <div className="row g-3 mt-1">
          {showLineInspector && (
            <div className={component.expectedOutput ? 'col-lg-7' : 'col-12'}>
              <div className="card overflow-hidden h-100">
                <div className="sk-cobalt-woven sk-card-cobalt-head d-flex align-items-center justify-content-between">
                  <h3 style={{ fontSize: '0.96rem', fontWeight: 800, color: '#FFFFFF' }} className="mb-0">
                    {ui.lineByLineHeading}
                  </h3>
                  <i className="bi bi-code-slash" style={{ color: '#7DD3FC', fontSize: '1rem' }}></i>
                </div>
                <div className="p-4 d-flex flex-column gap-2">
                  {lineByLine.map((item, idx) => {
                    const isFocused = idx === selectedLine
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedLine(idx)}
                        className="p-2 rounded-2 text-start w-100"
                        style={{
                          backgroundColor: 'var(--bg-surface-soft)',
                          border: isFocused
                            ? '1px solid var(--color-primary)'
                            : '1px solid var(--border-subtle)',
                          cursor: 'pointer'
                        }}
                      >
                        <code style={{ color: 'var(--color-primary)', fontWeight: 700, fontSize: '0.84rem' }}>
                          {item.line}
                        </code>
                        <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                          <FormattedText text={item.meaning} inline />
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          )}

          {component.expectedOutput && (
            <div className={showLineInspector ? 'col-lg-5' : 'col-12'}>
              <div className="card overflow-hidden h-100">
                <div className="sk-cobalt-woven sk-card-cobalt-head d-flex align-items-center justify-content-between">
                  <h3 style={{ fontSize: '0.96rem', fontWeight: 800, color: '#FFFFFF' }} className="mb-0">
                    {ui.expectedOutputHeading}
                  </h3>
                  <i className="bi bi-terminal" style={{ color: '#7DD3FC', fontSize: '1rem' }}></i>
                </div>
                <div className="p-4">
                  <pre
                    className="p-3 rounded-2 mb-0"
                    style={{
                      backgroundColor: '#070d1a',
                      color: '#e2e8f0',
                      fontSize: '0.84rem',
                      whiteSpace: 'pre-wrap'
                    }}
                  >
                    {component.expectedOutput}
                  </pre>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
