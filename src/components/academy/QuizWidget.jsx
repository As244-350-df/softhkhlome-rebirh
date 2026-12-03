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
      className="surface-card p-4 my-4"
      aria-labelledby="lesson-quiz-heading"
    >
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
        <div>
          <span className="section-kicker-orange mb-1">{ui.quizKicker}</span>
          <h3 id="lesson-quiz-heading" className="mb-0" style={{ fontSize: '1.2rem', fontWeight: 800 }}>
            {ui.quizHeading}
          </h3>
        </div>
        {previousScore && (
          <div className="tabular-nums" style={{ fontSize: '0.84rem', color: 'var(--color-primary)', fontWeight: 700 }}>
            {language === 'en' ? 'Best Score:' : 'Mbiri Yanu:'} {previousScore.score}/{previousScore.total}
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit}>
        <div className="d-flex flex-column gap-4">
          {questions.map((q, qIdx) => {
            const selected = answers[qIdx]
            return (
              <fieldset key={qIdx} className="border-0 p-0 m-0">
                <legend
                  className="mb-2"
                  style={{ fontSize: '0.96rem', fontWeight: 700, color: 'var(--text-main)' }}
                >
                  {qIdx + 1}. <FormattedText text={q.question} inline />
                </legend>

                <div className="d-flex flex-column gap-2">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = selected === optIdx
                    const isCorrect = q.correctIndex === optIdx

                    let borderColor = isSelected ? 'var(--color-primary)' : 'var(--border-subtle)'
                    let bgColor = isSelected ? 'var(--bg-surface-alt)' : 'var(--bg-surface-soft)'
                    if (submitted) {
                      if (isCorrect) {
                        borderColor = 'var(--color-primary)'
                        bgColor = 'rgba(var(--color-primary-rgb), 0.12)'
                      } else if (isSelected && !isCorrect) {
                        borderColor = 'var(--color-accent)'
                        bgColor = 'rgba(var(--color-accent-rgb), 0.12)'
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleSelect(qIdx, optIdx)}
                        disabled={submitted}
                        className="text-start p-3 rounded-3 d-flex align-items-center justify-content-between gap-2"
                        style={{
                          border: `1px solid ${borderColor}`,
                          backgroundColor: bgColor,
                          color: 'var(--text-main)',
                          cursor: submitted ? 'default' : 'pointer',
                          fontSize: '0.9rem',
                          fontWeight: isSelected ? 600 : 400
                        }}
                      >
                        <span><FormattedText text={opt} inline /></span>
                        {submitted && isCorrect && (
                          <i className="bi bi-check-circle-fill" style={{ color: 'var(--color-primary)' }}></i>
                        )}
                        {submitted && isSelected && !isCorrect && (
                          <i className="bi bi-x-circle-fill" style={{ color: 'var(--color-accent)' }}></i>
                        )}
                      </button>
                    )
                  })}
                </div>

                {submitted && q.explanation && (
                  <div className="mt-2 mb-0" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    <strong>{ui.explanationLabel}</strong> <FormattedText text={q.explanation} inline />
                  </div>
                )}
              </fieldset>
            )
          })}
        </div>

        <div className="d-flex flex-wrap align-items-center gap-2 mt-4">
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
