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
      className="sk-lesson-section-accent my-4"
    >
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 pb-3 sk-hairline-bottom">
        <div>
          <span
            className="d-inline-block mb-1"
            style={{
              fontSize: '0.73rem',
              fontWeight: 700,
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              color: 'var(--bs-link-color)'
            }}
          >
            {ui.visualFigureLabel}
          </span>
          <h2 style={{ fontSize: 'clamp(1.2rem, 2vw, 1.45rem)', fontWeight: 800 }} className="mb-0">
            {component.title || ui.beginnerGuideHeading}
          </h2>
        </div>
        <i className="bi bi-diagram-3" style={{ color: 'var(--bs-link-color)', fontSize: '1.25rem' }} aria-hidden="true"></i>
      </div>

      {(whatIsIt || realLifeAnalogy) && (
        <div className="row g-0 pt-2">
          {whatIsIt && (
            <div className={`${realLifeAnalogy ? 'col-md-6' : 'col-12'} sk-ruled-col`}>
              <div
                style={{
                  fontSize: '0.76rem',
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: 'var(--bs-link-color)'
                }}
                className="mb-2"
              >
                {component.whatIsItLabel || ui.whatIsItLabel}
              </div>
              <div style={{ fontSize: '0.94rem', color: 'var(--bs-body-color)', lineHeight: 1.65 }}>
                <FormattedText text={whatIsIt} />
              </div>
            </div>
          )}

          {realLifeAnalogy && (
            <div className={`${whatIsIt ? 'col-md-6' : 'col-12'} sk-ruled-col`}>
              <div
                style={{
                  fontSize: '0.76rem',
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: 'var(--brand-accent)'
                }}
                className="mb-2"
              >
                {component.analogyLabel || ui.analogyLabel}
              </div>
              <div style={{ fontSize: '0.94rem', color: 'var(--bs-body-color)', lineHeight: 1.65 }}>
                <FormattedText text={realLifeAnalogy} />
              </div>
            </div>
          )}
        </div>
      )}

      {steps.length > 0 && (
        <div className={`pt-4 sk-hairline-top ${keyTakeaway ? 'pb-3' : 'pb-0'}`}>
          <div
            style={{
              fontSize: '0.76rem',
              fontWeight: 800,
              letterSpacing: '0.07em',
              textTransform: 'uppercase',
              color: 'var(--bs-secondary-color)'
            }}
            className="mb-3"
          >
            {ui.howItWorksLabel}
          </div>
          <div className="row g-0">
            {steps.map((stepText, idx) => (
              <div key={idx} className="col-md-4 sk-ruled-col" style={{ paddingTop: '0.5rem', paddingBottom: '0.5rem' }}>
                <div
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: 'var(--bs-secondary-color)'
                  }}
                  className="mb-1"
                >
                  {isEn ? `Step ${idx + 1}` : `Sitepe ${idx + 1}`}
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--bs-secondary-color)', lineHeight: 1.6 }}>
                  <FormattedText text={stepText} inline />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {keyTakeaway && (
        <div
          className="pt-3 mt-2 sk-hairline-top"
          style={{
            fontSize: '0.9rem',
            color: 'var(--bs-body-color)'
          }}
        >
          <strong style={{ color: 'var(--bs-link-color)' }}>
            {isEn ? 'Beginner Takeaway:' : 'Mfundo Yofunika:'}{' '}
          </strong>
          <FormattedText text={keyTakeaway} inline />
        </div>
      )}
    </section>
  )
}

export function BeginnerFlowDiagramBlock({ component = {}, language = 'ny' }) {
  const isEn = language === 'en'
  const [selectedStep, setSelectedStep] = useState(0)

  if (component.guide && component.guide.diagramType) {
    return (
      <div className="my-4">
        <ConceptDiagram guide={component.guide} language={language} />
      </div>
    )
  }

  const steps = Array.isArray(component.steps) ? component.steps : []
  if (steps.length === 0) return null

  return (
    <div className="sk-hairline-top sk-hairline-bottom py-4 my-4">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
        <div>
          <div style={{ fontSize: '0.73rem', fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--bs-link-color)' }}>
            {isEn ? 'Interactive Flow Diagram' : 'Chithunzi cha Ndondomeko'}
          </div>
          <h3 className="mb-0" style={{ fontSize: '1.08rem', fontWeight: 800 }}>
            {component.title || (isEn ? 'How It Flows Step by Step' : 'Mmene Zikuyendera Sitepe ndi Sitepe')}
          </h3>
        </div>
        {component.subtitle && (
          <span style={{ fontSize: '0.8rem', color: 'var(--bs-secondary-color)' }}>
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
                  minWidth: 0,
                  backgroundColor: isMiddleHighlight ? undefined : 'var(--bs-secondary-bg)',
                  color: isMiddleHighlight ? '#FFFFFF' : 'var(--bs-body-color)',
                  border: isSelected
                    ? '2px solid var(--bs-primary)'
                    : '1px solid var(--bs-border-color)',
                  cursor: 'pointer'
                }}
              >
                <div
                  className="tabular-nums"
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    color: isMiddleHighlight ? '#7DD3FC' : 'var(--bs-link-color)'
                  }}
                >
                  {node.tag || (isEn ? `STEP ${idx + 1}` : `SITEPE ${idx + 1}`)}
                </div>
                <div style={{ fontWeight: 800, fontSize: '0.94rem' }} className="mt-1">
                  {node.label}
                </div>
                {node.detail && (
                  <div
                    className="mt-1"
                    style={{
                      fontSize: '0.82rem',
                      color: isMiddleHighlight ? 'rgba(255,255,255,0.92)' : 'var(--bs-secondary-color)'
                    }}
                  >
                    {node.detail}
                  </div>
                )}
              </button>
              {idx < steps.length - 1 && (
                <div className="d-flex align-items-center justify-content-center py-1 flex-shrink-0" aria-hidden="true">
                  <svg width="24" height="18" viewBox="0 0 26 18" fill="none">
                    <path
                      d="M2 9H22M22 9L16 3M22 9L16 15"
                      stroke={selectedStep >= idx ? '#FF5A36' : 'var(--bs-primary)'}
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
    <section id={component.sectionId} className="sk-lesson-section">
      {component.heading && (
        <div className="mb-3">
          <span
            className="d-inline-block mb-1"
            style={{ fontSize: '0.73rem', fontWeight: 700, letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--bs-link-color)' }}
          >
            {isEn ? 'Interactive Practice' : 'Kuyesa Pano'}
          </span>
          <h2 style={{ fontSize: 'clamp(1.25rem, 2.2vw, 1.5rem)', fontWeight: 800 }} className="mb-0">
            {component.heading}
          </h2>
        </div>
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
            className="d-flex flex-wrap align-items-center justify-content-between gap-2 px-3 py-2"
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
          <div className="p-3" style={{ overflowX: 'auto', maxWidth: '100%' }}>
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
        <div className="row g-4 mt-3">
          {showLineInspector && (
            <div className={component.expectedOutput ? 'col-lg-7' : 'col-12'} style={{ minWidth: 0 }}>
              <div className="d-flex align-items-center justify-content-between pb-2 mb-2 sk-hairline-bottom">
                <h3 style={{ fontSize: '0.98rem', fontWeight: 800, color: 'var(--bs-body-color)' }} className="mb-0">
                  {ui.lineByLineHeading}
                </h3>
                <i className="bi bi-code-slash" style={{ color: 'var(--bs-link-color)', fontSize: '1rem' }} aria-hidden="true"></i>
              </div>
              <div>
                {lineByLine.map((item, idx) => {
                  const isFocused = idx === selectedLine
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedLine(idx)}
                      className="sk-syllabus-row text-start w-100 border-start-0 border-end-0 bg-transparent"
                      style={{
                        borderBottom: idx === lineByLine.length - 1 ? '1px solid var(--bs-border-color)' : 'none',
                        backgroundColor: isFocused ? 'rgba(var(--bs-primary-rgb), 0.06)' : 'transparent',
                        cursor: 'pointer',
                        display: 'block'
                      }}
                    >
                      <div style={{ wordBreak: 'break-word' }}>
                        <code style={{ color: 'var(--bs-link-color)', fontWeight: 700, fontSize: '0.84rem' }}>
                          {item.line}
                        </code>
                      </div>
                      <div style={{ fontSize: '0.86rem', color: 'var(--bs-secondary-color)', marginTop: '3px', lineHeight: 1.55 }}>
                        <FormattedText text={item.meaning} inline />
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {component.expectedOutput && (
            <div className={showLineInspector ? 'col-lg-5' : 'col-12'} style={{ minWidth: 0 }}>
              <div className="d-flex align-items-center justify-content-between pb-2 mb-2 sk-hairline-bottom">
                <h3 style={{ fontSize: '0.98rem', fontWeight: 800, color: 'var(--bs-body-color)' }} className="mb-0">
                  {ui.expectedOutputHeading}
                </h3>
                <i className="bi bi-terminal" style={{ color: 'var(--bs-link-color)', fontSize: '1rem' }} aria-hidden="true"></i>
              </div>
              <pre
                className="p-3 rounded-3 mb-0"
                style={{
                  backgroundColor: '#070d1a',
                  color: '#e2e8f0',
                  fontSize: '0.84rem',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                  border: '1px solid var(--bs-border-color)',
                  maxWidth: '100%',
                  overflowX: 'auto'
                }}
              >
                {component.expectedOutput}
              </pre>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
