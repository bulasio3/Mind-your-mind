import { Mail, Phone } from 'lucide-react'
import { emailLink, phoneLink, useContact, whatsappLink } from '../lib/contact'
import WhatsAppIcon from './WhatsAppIcon'

export default function ContactDetails() {
  const c = useContact()
  const wa = whatsappLink(c), tel = phoneLink(c), mail = emailLink(c)
  if (!wa && !tel && !mail && !c.address && !c.hours) return <div className="public-callout"><h3>Official contact details are being prepared.</h3><p>They will appear here once confirmed.</p></div>
  return <div className="public-callout"><h3>Contact us</h3>
    <div className="contact-actions">
      {wa && <a className="contact-action whatsapp" href={wa} target="_blank" rel="noreferrer"><span className="contact-icon"><WhatsAppIcon /></span><span><strong>WhatsApp</strong><small>{c.whatsapp}</small></span></a>}
      {tel && <a className="contact-action phone" href={tel}><span className="contact-icon"><Phone size={22} /></span><span><strong>Telephone</strong><small>{c.phone}</small></span></a>}
      {mail && <a className="contact-action email" href={mail}><span className="contact-icon"><Mail size={22} /></span><span><strong>Email</strong><small>{c.email}</small></span></a>}
    </div>
    {c.address && <p>Address: {c.address}</p>}
    {c.hours && <p>Opening hours: {c.hours}</p>}
  </div>
}
