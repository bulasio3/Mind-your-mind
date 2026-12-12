import { useEffect } from 'react'
import { LogOut } from 'lucide-react'

const SAFE_PAGE = 'https://www.google.com'

// Sends the visitor to a neutral page at once. Pressing Escape twice does the same.
function leave() { window.location.replace(SAFE_PAGE) }

export default function QuickExit() {
  const hidden = window.location.pathname.startsWith('/admin')
  useEffect(() => {
    if (hidden) return
    let last = 0
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      const now = Date.now()
      if (now - last < 700) leave()
      last = now
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [hidden])
  if (hidden) return null
  return <button type="button" className="quick-exit" onClick={leave} aria-label="Leave this site quickly. Opens a neutral page."><LogOut size={16} /> Leave quickly</button>
}
