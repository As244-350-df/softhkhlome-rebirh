import React from 'react'

const SAFE_SPAN_CLASSES = new Set([
  'text-primary-blue',
  'text-accent',
  'lesson-strong',
  'lesson-mark',
  'lesson-inline-code',
  'fw-bold'
])

const PAIRED_BLOCK_TAGS = ['p', 'ul', 'ol', 'li', 'div', 'h4']

function decodeBasicEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
}

function findMatchingCloseTag(str, tagName, openTagEndIndex) {
  const openRe = new RegExp(`<${tagName}(?:\\s+class="[^"]*")?\\s*>`, 'gi')
  const closeRe = new RegExp(`</${tagName}>`, 'gi')
  let depth = 1
  let cursor = openTagEndIndex

  while (cursor < str.length) {
    openRe.lastIndex = cursor
    closeRe.lastIndex = cursor
    const nextOpen = openRe.exec(str)
    const nextClose = closeRe.exec(str)

    if (!nextClose) return -1

    if (nextOpen && nextOpen.index < nextClose.index) {
      depth += 1
      cursor = nextOpen.index + nextOpen[0].length
    } else {
      depth -= 1
      if (depth === 0) {
        return {
          closeStart: nextClose.index,
          closeEnd: nextClose.index + nextClose[0].length
        }
      }
      cursor = nextClose.index + nextClose[0].length
    }
  }
  return -1
}

function renderInlineNodes(text, keyPrefix = 'in') {
  if (!text) return null
  const nodes = []
  let cursor = 0
  let partIdx = 0

  // Match: 1) `inline code` 2) <br> / <br/> 3) paired inline HTML tags 4) **bold**
  const tokenRegex = /`([^`]+)`|<br\s*\/?>|<(strong|b|em|i|code|mark|kbd|span)(?:\s+class="([^"]*)")?\s*>|\*\*([^*]+)\*\*/gi

  while (cursor < text.length) {
    tokenRegex.lastIndex = cursor
    const match = tokenRegex.exec(text)
    if (!match) {
      const tail = text.slice(cursor)
      if (tail) nodes.push(decodeBasicEntities(tail))
      break
    }

    if (match.index > cursor) {
      nodes.push(decodeBasicEntities(text.slice(cursor, match.index)))
    }

    const [fullMatch, codeTick, htmlTag, spanClass, boldMd] = match

    if (codeTick !== undefined) {
      nodes.push(
        <code key={`${keyPrefix}-c-${partIdx++}`} className="lesson-inline-code">
          {codeTick}
        </code>
      )
      cursor = match.index + fullMatch.length
      continue
    }

    if (/^<br/i.test(fullMatch)) {
      nodes.push(<br key={`${keyPrefix}-br-${partIdx++}`} />)
      cursor = match.index + fullMatch.length
      continue
    }

    if (htmlTag) {
      const tagLower = htmlTag.toLowerCase()
      const openEnd = match.index + fullMatch.length
      const closing = findMatchingCloseTag(text, tagLower, openEnd)
      if (closing === -1) {
        // Unpaired token (e.g., generic literal like <i> inside prose): keep as literal text
        nodes.push(fullMatch)
        cursor = openEnd
        continue
      }

      const innerRaw = text.slice(openEnd, closing.closeStart)
      const key = `${keyPrefix}-t-${partIdx++}`

      if (tagLower === 'code') {
        nodes.push(
          <code key={key} className="lesson-inline-code">
            {decodeBasicEntities(innerRaw)}
          </code>
        )
      } else if (tagLower === 'kbd') {
        nodes.push(
          <kbd key={key} className="lesson-kbd">
            {decodeBasicEntities(innerRaw)}
          </kbd>
        )
      } else if (tagLower === 'mark') {
        nodes.push(
          <mark key={key} className="lesson-mark">
            {renderInlineNodes(innerRaw, key)}
          </mark>
        )
      } else if (tagLower === 'strong' || tagLower === 'b') {
        nodes.push(
          <strong key={key} className="lesson-strong">
            {renderInlineNodes(innerRaw, key)}
          </strong>
        )
      } else if (tagLower === 'em' || tagLower === 'i') {
        nodes.push(
          <em key={key} className="lesson-em">
            {renderInlineNodes(innerRaw, key)}
          </em>
        )
      } else if (tagLower === 'span') {
        const safeClass = (spanClass || '')
          .split(/\s+/)
          .filter((cls) => SAFE_SPAN_CLASSES.has(cls))
          .join(' ')
        nodes.push(
          <span key={key} className={safeClass || undefined}>
            {renderInlineNodes(innerRaw, key)}
          </span>
        )
      }
      cursor = closing.closeEnd
      continue
    }

    if (boldMd !== undefined) {
      const key = `${keyPrefix}-b-${partIdx++}`
      nodes.push(
        <strong key={key} className="lesson-strong">
          {renderInlineNodes(boldMd, key)}
        </strong>
      )
      cursor = match.index + fullMatch.length
      continue
    }

    nodes.push(fullMatch)
    cursor = match.index + fullMatch.length
  }

  return nodes
}

function renderRichBlocks(text, keyPrefix = 'blk') {
  if (!text) return null
  const nodes = []
  let cursor = 0
  let idx = 0

  // Match top-level paired block HTML tags (outside of backticks)
  const blockTagRegex = /`([^`]+)`|<(p|ul|ol|li|div|h4)(?:\s+class="([^"]*)")?\s*>/gi

  while (cursor < text.length) {
    blockTagRegex.lastIndex = cursor
    const match = blockTagRegex.exec(text)

    if (!match) {
      const rem = text.slice(cursor)
      if (rem.trim()) {
        nodes.push(<React.Fragment key={`${keyPrefix}-tx-${idx++}`}>{renderInlineNodes(rem, `${keyPrefix}-${idx}`)}</React.Fragment>)
      }
      break
    }

    const [fullMatch, codeTick, blockTag] = match

    // Skip backticked blocks when scanning for block HTML boundaries
    if (codeTick !== undefined) {
      const upToEndOfCode = text.slice(cursor, match.index + fullMatch.length)
      nodes.push(
        <React.Fragment key={`${keyPrefix}-ic-${idx++}`}>
          {renderInlineNodes(upToEndOfCode, `${keyPrefix}-${idx}`)}
        </React.Fragment>
      )
      cursor = match.index + fullMatch.length
      continue
    }

    if (match.index > cursor) {
      const leading = text.slice(cursor, match.index)
      if (leading.trim()) {
        nodes.push(
          <p key={`${keyPrefix}-lp-${idx++}`} className="lesson-p">
            {renderInlineNodes(leading.trim(), `${keyPrefix}-${idx}`)}
          </p>
        )
      }
    }

    const tagLower = blockTag.toLowerCase()
    const openEnd = match.index + fullMatch.length
    const closing = findMatchingCloseTag(text, tagLower, openEnd)

    if (closing === -1 || !PAIRED_BLOCK_TAGS.includes(tagLower)) {
      nodes.push(
        <React.Fragment key={`${keyPrefix}-lit-${idx++}`}>
          {renderInlineNodes(fullMatch, `${keyPrefix}-${idx}`)}
        </React.Fragment>
      )
      cursor = openEnd
      continue
    }

    const innerRaw = text.slice(openEnd, closing.closeStart)
    const key = `${keyPrefix}-${tagLower}-${idx++}`

    if (tagLower === 'p') {
      nodes.push(
        <p key={key} className="lesson-p">
          {renderInlineNodes(innerRaw.trim(), key)}
        </p>
      )
    } else if (tagLower === 'ul') {
      nodes.push(
        <ul key={key} className="lesson-list">
          {renderRichBlocks(innerRaw, key)}
        </ul>
      )
    } else if (tagLower === 'ol') {
      nodes.push(
        <ol key={key} className="lesson-list">
          {renderRichBlocks(innerRaw, key)}
        </ol>
      )
    } else if (tagLower === 'li') {
      nodes.push(<li key={key}>{renderInlineNodes(innerRaw.trim(), key)}</li>)
    } else if (tagLower === 'h4') {
      nodes.push(
        <h4 key={key} className="lesson-subhead">
          {renderInlineNodes(innerRaw.trim(), key)}
        </h4>
      )
    } else if (tagLower === 'div') {
      nodes.push(
        <div key={key} className="lesson-p">
          {renderRichBlocks(innerRaw, key)}
        </div>
      )
    }

    cursor = closing.closeEnd
  }

  return nodes
}

function FormattedText({ text, inline = false, className = '' }) {
  if (!text || typeof text !== 'string') return null

  const hasBlockTags =
    !inline &&
    /<(?:p|ul|ol|li|div|h4)(?:\s+class="[^"]*")?\s*>/i.test(text.replace(/`[^`]*`/g, ''))

  if (inline || !hasBlockTags) {
    const content = renderInlineNodes(text)
    return inline ? (
      <span className={`lesson-rich-text ${className}`.trim()}>{content}</span>
    ) : (
      <div className={`lesson-rich-text ${className}`.trim()}>{content}</div>
    )
  }

  // Verify at least one allowed paired block tag exists cleanly
  const content = renderRichBlocks(text)
  return <div className={`lesson-rich-text ${className}`.trim()}>{content}</div>
}

export default FormattedText
