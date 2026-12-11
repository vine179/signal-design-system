import { useEffect, useState } from 'react'

const normalize = (pathname: string) => {
  const trimmed = pathname.replace(/\/+$/, '')
  return trimmed === '' ? '/' : trimmed
}

/**
 * Minimal path router. Internal links are intercepted, pushed into history,
 * and re-rendered without a full reload. In-page hashes keep native behaviour.
 */
export function useRoute() {
  const [path, setPath] = useState(() => normalize(window.location.pathname))

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }

      const anchor = (event.target as Element | null)?.closest('a')
      if (!anchor) return

      const href = anchor.getAttribute('href')
      if (!href || !href.startsWith('/')) return
      if (anchor.target && anchor.target !== '_self') return
      if (anchor.hasAttribute('download')) return

      const url = new URL(href, window.location.href)
      if (url.origin !== window.location.origin) return

      // Same page + hash: let the browser scroll natively.
      if (url.pathname === window.location.pathname && url.hash) return

      event.preventDefault()
      window.history.pushState({}, '', `${url.pathname}${url.search}${url.hash}`)
      setPath(normalize(url.pathname))
    }

    const onPop = () => {
      setPath(normalize(window.location.pathname))
      window.scrollTo(0, 0)
    }

    document.addEventListener('click', onClick)
    window.addEventListener('popstate', onPop)
    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('popstate', onPop)
    }
  }, [])

  return path
}
