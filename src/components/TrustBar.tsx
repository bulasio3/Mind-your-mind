import { HeartHandshake, Phone, ShieldCheck, UserCheck } from 'lucide-react'
import { useTrust } from '../lib/trust'

export default function TrustBar() {
  const t = useTrust()
  return <section className="trust-bar" aria-label="About this website">
    <ul>
      <li><ShieldCheck size={24} /><span><strong>Information, not diagnosis</strong>Educational support. It does not replace a professional.</span></li>
      <li><Phone size={24} /><span><strong>Need help right now?</strong><a href="/urgent-help">See urgent help options</a></span></li>
      {t.whoWeAre && <li><HeartHandshake size={24} /><span><strong>Who runs this site</strong><span className="trust-clamp">{t.whoWeAre}</span><a href="/about">Read more</a></span></li>}
      {t.reviewedBy && <li><UserCheck size={24} /><span><strong>Content review</strong>{t.reviewedBy}</span></li>}
    </ul>
  </section>
}
