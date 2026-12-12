import { Facebook, Instagram } from 'lucide-react'
import { useContact } from '../lib/contact'

export default function SocialLinks() {
  const c = useContact()
  return <div className="social-links">
    {c.instagram.startsWith('https://') && <a href={c.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17} /></a>}
    {c.facebook.startsWith('https://') && <a href={c.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={17} /></a>}
  </div>
}
