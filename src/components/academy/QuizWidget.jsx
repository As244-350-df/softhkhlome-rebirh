import React, { useState } from 'react'
import { useAcademy } from '../../context/academyContext'
import { getAcademyUi } from '../../data/academy/uiTranslations'
import FormattedText from './FormattedText'

function QuizWidget({ courseSlug, lessonSlug, questions = [] }) {
  const { state, language, saveQuizResult } = useAcademy()
  const ui = getAcademyUi(language)
  const key = `${courseSlug}/${lessonSlug}`
  const previousScore = state.quizScores[key]

  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)

  if (!questions || questions.length === 0) return null

  const handleSelect = (qIdx, optIdx) => {
    if (submitted) return
    setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    let correctCount = 0
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correctIndex) correctCount++
    })
    setSubmitted(true)
    saveQuizResult(courseSlug, lessonSlug, correctCount, questions.length)
  }

  const handleRetake = () => {
    setAnswers({})
    setSubmitted(false)
  }

  const allAnswered = questions.every((_, idx) => answers[idx] !== undefined)

  return (
    <section
      className="sk-lesson-section-accent my-4"
      aria-labelledby="lesson-quiz-heading"
    >
      <div className="d-flex flex-wrap align-items-end justify-content-between gap-2 pb-3 mb-4 sk-hairline-bottom">
        <div>
          <span className="section-kicker-orange mb-1">{ui.quizKicker}</span>
          <h2 id="lesson-quiz-heading" className="mb-0" style={{ fontSize: 'clamp(1.2rem, 2vw, 1.45rem)', fontWeight: 800 }}>
            {ui.quizHeading}
          </h2>
        </div>
        {previousScore && (
          <div className="tabular-nums" style={{ fontSize: '0.86rem', color: 'var(--bs-link-color)', fontWeight: 700 }}>
            {language === 'en' ? 'Best Score:' : 'Mbiri Yanu:'} {previousScore.score}/{previousScore.total}
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit}>
        <div className="d-flex flex-column gap-4">
          {questions.map((q, qIdx) => {
            const selected = answers[qIdx]
            return (
              <fieldset
                key={qIdx}
                className="border-0 p-0 m-0"
                style={{
                  paddingTop: qIdx > 0 ? '1.25rem' : 0,
                  borderTop: qIdx > 0 ? '1px solid var(--bs-border-color)' : 'none'
                }}
              >
                <legend
                  className="mb-3"
                  style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--bs-body-color)', lineHeight: 1.5 }}
                >
                  <span className="tabular-nums me-2" style={{ color: 'var(--bs-link-color)' }}>
                    0{qIdx + 1}.
                  </span>
                  <FormattedText text={q.question} inline />
                </legend>

                <div className="d-flex flex-column gap-2">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = selected === optIdx
                    const isCorrect = q.correctIndex === optIdx

                    let borderColor = isSelected ? 'var(--bs-link-color)' : 'var(--bs-border-color)'
                    let bgColor = isSelected ? 'rgba(var(--bs-primary-rgb), 0.08)' : 'var(--bs-body-bg)'
                    if (submitted) {
                      if (isCorrect) {
                        borderColor = 'var(--color-success)'
                        bgColor = 'rgba(var(--color-success-rgb), 0.14)'
                      } else if (isSelected && !isCorrect) {
                        borderColor = 'var(--color-danger)'
                        bgColor = 'rgba(var(--color-danger-rgb), 0.14)'
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleSelect(qIdx, optIdx)}
                        disabled={submitted}
                        aria-pressed={isSelected}
                        className="text-start p-3 rounded-3 d-flex align-items-center justify-content-between gap-2 w-100"
                        style={{
                          minHeight: '44px',
                          border: `1px solid ${borderColor}`,
                          backgroundColor: bgColor,
                          color: 'var(--bs-body-color)',
                          cursor: submitted ? 'default' : 'pointer',
                          fontSize: '0.92rem',
                          fontWeight: isSelected ? 600 : 400
                        }}
                      >
                        <span style={{ minWidth: 0, wordBreak: 'break-word' }}><FormattedText text={opt} inline /></span>
                        {submitted && isCorrect && (
                          <i className="bi bi-check-circle-fill flex-shrink-0" style={{ color: 'var(--color-success)' }}></i>
                        )}
                        {submitted && isSelected && !isCorrect && (
                          <i className="bi bi-x-circle-fill flex-shrink-0" style={{ color: 'var(--color-danger)' }}></i>
                        )}
                      </button>
                    )
                  })}
                </div>

                {submitted && q.explanation && (
                  <div className="mt-2 mb-0" style={{ fontSize: '0.86rem', color: 'var(--bs-secondary-color)' }}>
                    <strong style={{ color: 'var(--bs-body-color)' }}>{ui.explanationLabel}</strong>{' '}
                    <FormattedText text={q.explanation} inline />
                  </div>
                )}
              </fieldset>
            )
          })}
        </div>

        <div className="d-flex flex-wrap align-items-center gap-2 mt-4 pt-3 sk-hairline-top">
          {!submitted ? (
            <button
              type="submit"
              disabled={!allAnswered}
              className="btn btn-brand-primary"
            >
              <i className="bi bi-check2-circle"></i>
              <span>{ui.submitQuiz}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleRetake}
              className="btn btn-brand-outline"
            >
              <i className="bi bi-arrow-repeat"></i>
              <span>{ui.retakeQuiz}</span>
            </button>
          )}
        </div>
      </form>
    </section>
  )
}

export default QuizWidget
