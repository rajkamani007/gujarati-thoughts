export const QUOTE_AUTHORS = [
  'Ayn Rand',
  'Mahatma Gandhi',
  'Swami Vivekananda',
  'Rumi',
  'Unknown',
]

export const QUOTE_LANGUAGES = [
  { value: 'gujarati', label: 'Gujarati' },
  { value: 'english', label: 'English' },
  { value: 'hindi', label: 'Hindi' },
]

export function linesFromQuote(item) {
  if (Array.isArray(item?.quote_lines) && item.quote_lines.length > 0) {
    return [...item.quote_lines]
  }
  if (item?.quote_text) {
    return item.quote_text.split(/\r?\n/).filter(Boolean)
  }
  return ['']
}

export function generateQuoteImageBlob({ lines, author, title }) {
  const width = 800
  const height = 800
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#0a0a0a'
  ctx.fillRect(0, 0, width, height)

  ctx.fillStyle = 'rgba(255,255,255,0.08)'
  for (let x = 12; x < width; x += 24) {
    for (let y = 12; y < height; y += 24) {
      ctx.beginPath()
      ctx.arc(x, y, 1.2, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  const activeLines = lines.filter((line) => line.trim())
  const fontSize = activeLines.length > 2 ? 34 : 40
  ctx.fillStyle = '#ffffff'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = `500 ${fontSize}px Arial, sans-serif`

  const lineHeight = fontSize * 1.45
  const blockHeight = activeLines.length * lineHeight
  let startY = (height / 2) - (blockHeight / 2) + (lineHeight / 2)

  activeLines.forEach((line) => {
    ctx.fillText(line.trim(), width / 2, startY, width - 80)
    startY += lineHeight
  })

  if (author?.trim()) {
    ctx.textAlign = 'left'
    ctx.textBaseline = 'bottom'
    ctx.font = '400 24px Arial, sans-serif'
    ctx.fillStyle = 'rgba(255,255,255,0.9)'
    ctx.fillText(author.trim(), 36, height - 36, width - 72)
  }

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png', 0.95)
  })
}
