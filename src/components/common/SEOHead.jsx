import { useEffect } from 'react'

function SEOHead({ title, description, keywords }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | The Gujju Kalam`
      : 'The Gujju Kalam - Gujarati Quotes, Status & Wallpapers'
    document.title = fullTitle

    const setMeta = (name, content) => {
      if (!content) return
      let el = document.querySelector(`meta[name="${name}"]`)
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute('name', name)
        document.head.appendChild(el)
      }
      el.setAttribute('content', content)
    }

    setMeta('description', description)
    setMeta('keywords', keywords)
  }, [title, description, keywords])

  return null
}

export default SEOHead
