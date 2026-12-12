import { Phone } from 'lucide-react'

export default function UrgentHelpLink() {
  const path = window.location.pathname.replace(/\/+$/, '')
  if (path === '/urgent-help' || path.startsWith('/admin')) return null
  return <a className="urgent-help-link" href="/urgent-help"><Phone size={16}/> Urgent help</a>
}
