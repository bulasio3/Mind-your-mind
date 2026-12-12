import { useContact } from '../lib/contact'

export default function ContactDetails() {
  const c = useContact()
  const wa = c.whatsapp.replace(/\D/g, '')
  if (!c.email && !c.phone && !wa && !c.address && !c.hours) return <div className="public-callout"><h3>Official contact details are being prepared.</h3><p>They will appear here once confirmed.</p></div>
  return <div className="public-callout"><h3>Contact us</h3>
    {c.email && <p>Email: <a className="text-link" href={'mailto:' + c.email}>{c.email}</a></p>}
    {c.phone && <p>Phone: <a className="text-link" href={'tel:' + c.phone.replace(/\s/g, '')}>{c.phone}</a></p>}
    {wa && <p>WhatsApp: <a className="text-link" href={'https://wa.me/' + wa} target="_blank" rel="noreferrer">{c.whatsapp}</a></p>}
    {c.address && <p>Address: {c.address}</p>}
    {c.hours && <p>Opening hours: {c.hours}</p>}
  </div>
}
