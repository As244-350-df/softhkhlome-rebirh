import React from 'react'
import {
  SimplifiedExplanationBlock,
  BeginnerFlowDiagramBlock,
  BeginnerCodeBlock
} from './EducationalBlocks'

/**
 * Helper function to render beginner-friendly educational components:
 * supports `explanation` (simplified concepts + analogies), `flow-diagram`, and `code-block`.
 */
export function renderEducationalComponent(component, options = {}) {
  if (!component || typeof component !== 'object') return null
  const language = options.language || 'ny'
  const key = component.id || options.key

  switch (component.type) {
    case 'explanation':
    case 'simplified-explanation':
    case 'concept':
      return <SimplifiedExplanationBlock key={key} component={component} language={language} />

    case 'flow-diagram':
    case 'diagram':
    case 'flowchart':
      return <BeginnerFlowDiagramBlock key={key} component={component} language={language} />

    case 'code-block':
    case 'code':
    case 'code-example':
      return <BeginnerCodeBlock key={key} component={component} language={language} />

    default:
      return null
  }
}

export function renderEducationalBlocks(blocks = [], options = {}) {
  if (!Array.isArray(blocks) || blocks.length === 0) return null
  return blocks.map((block, idx) =>
    renderEducationalComponent(block, {
      ...options,
      key: block?.id || `edu-block-${idx}`
    })
  )
}
