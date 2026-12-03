/**
 * Strips both paired safe HTML tags and inline markdown markers (`...`, **...**)
 * so browser titles, meta tags, and JSON-LD snippets stay pure plain text.
 */
export function stripFormatting(input) {
  if (typeof input !== 'string') return ''
  let out = input
  // Preserve contents inside backticks while removing backtick delimiters
  out = out.replace(/`([^`]+)`/g, '$1')
  // Remove paired structural/formatting HTML tags while adding spacing around block elements
  out = out.replace(/<\/(?:p|li|div|h4|ul|ol)>/gi, ' ')
  out = out.replace(/<(?:p|ul|ol|li|div|h4|strong|b|em|i|code|mark|kbd|span|br)(?:\s+class="[^"]*")?\s*\/?>/gi, '')
  out = out.replace(/<\/(?:strong|b|em|i|code|mark|kbd|span)>/gi, '')
  // Unwrap bold markdown
  out = out.replace(/\*\*([^*]+)\*\*/g, '$1')
  // Decode common HTML entities used in educational copy
  out = out
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
  return out.replace(/\s+/g, ' ').trim()
}
