import { Phone } from 'lucide-react'

export default function UrgentHelpLink() {
  if (window.location.pathname.replace(/\/+$/, '') === '/urgent-help') return null
  return <a className="urgent-help-link" href="/urgent-help"><Phone size={16}/> Urgent help</a>
}
