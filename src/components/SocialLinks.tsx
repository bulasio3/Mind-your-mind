import { Facebook, Instagram, Mail, Phone } from 'lucide-react'
import { emailLink, phoneLink, useContact, whatsappLink } from '../lib/contact'
import WhatsAppIcon from './WhatsAppIcon'

export default function SocialLinks() {
  const c = useContact()
  const wa = whatsappLink(c), tel = phoneLink(c), mail = emailLink(c)
  return <div className="social-links">
    {wa && <a href={wa} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsAppIcon size={17} /></a>}
    {tel && <a href={tel} aria-label="Telephone"><Phone size={17} /></a>}
    {mail && <a href={mail} aria-label="Email"><Mail size={17} /></a>}
    {c.instagram.startsWith('https://') && <a href={c.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17} /></a>}
    {c.facebook.startsWith('https://') && <a href={c.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={17} /></a>}
  </div>
}
