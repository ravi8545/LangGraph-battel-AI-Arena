/** Simple markdown-to-HTML converter for display */
export function renderMarkdown(text) {
  if (!text) return ''

  let html = text
    // Horizontal rules
    .replace(/^---$/gm, '<hr/>')
    // Headers
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h3>$1</h3>')
    // Blockquotes
    .replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>')
    // Bold
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    // Italic
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    // Unordered list items
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    // Numbered list items
    .replace(/^\d+\.\s(.+)$/gm, '<li>$1</li>')

  // Wrap consecutive <li> in <ul>
  html = html.replace(/((?:<li>.+<\/li>\n?)+)/g, '<ul>$1</ul>')

  // Paragraphs: wrap remaining lines
  const lines = html.split('\n')
  const processed = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i].trim()
    if (
      line === '' ||
      line.startsWith('<h') ||
      line.startsWith('<hr') ||
      line.startsWith('<ul') ||
      line.startsWith('<li') ||
      line.startsWith('</ul') ||
      line.startsWith('<blockquote')
    ) {
      processed.push(lines[i])
    } else {
      processed.push(`<p>${lines[i]}</p>`)
    }
    i++
  }

  return processed.join('')
}
