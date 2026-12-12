import { ArrowLeft, Leaf, Phone, ShieldCheck } from 'lucide-react'
import { parseLines, useUrgent } from '../lib/urgentHelp'

export default function UrgentHelpPage() {
  const u = useUrgent()
  const lines = parseLines(u.lines)
  return <div className="content-page"><header className="content-topbar"><a className="brand" href="/"><span className="brand-mark"><Leaf/></span><span className="brand-copy"><strong>mind your mind</strong><small>HEAL · GROW · THRIVE</small></span></a><a className="back-home" href="/"><ArrowLeft size={16}/> Back home</a></header>
    <main className="stories-main">
      <div className="stories-heading"><span className="eyebrow">URGENT HELP</span><h1>If you need help <em>now.</em></h1>
        <p>{u.intro || 'If you or someone near you may be in danger or at risk of self-harm, please contact a person or service who can help right away. Do not wait.'}</p></div>
      <div className="public-callout" style={{ marginTop: 0 }}><h3>Right now</h3>
        <p>Go to the nearest health facility or call your local emergency number. If you can, stay with someone you trust or ask them to stay with you. Remove anything you could use to hurt yourself from where you are.</p></div>
      {lines.length > 0 ? <div className="public-card-grid" style={{ marginTop: 30 }}>
        {lines.map((l, i) => { const tel = l.number.replace(/[^\d+]/g, ''); return <article className="public-card" key={i}>
          <Phone size={22}/><h3>{l.name}</h3>
          {l.number && (tel ? <p><a className="text-link" href={'tel:' + tel}>{l.number}</a></p> : <p>{l.number}</p>)}
          {l.hours && <p>{l.hours}</p>}{l.note && <p>{l.note}</p>}</article> })}
      </div> : <div className="public-callout"><h3>Phone numbers are being confirmed</h3><p>We only publish numbers after they have been checked with the service. Until they appear here, go to the nearest health facility or call your local emergency number.</p></div>}
      {u.afterHours && <div className="public-callout"><h3>At night or on weekends</h3><p>{u.afterHours}</p></div>}
      <div className="gentle-note" style={{ marginTop: 30 }}><ShieldCheck/><p><strong>Important:</strong> Mind Your Mind is not an emergency or crisis service. Messages sent through this website are not monitored in real time.</p></div>
      {u.reviewed && <p className="stories-safety">Numbers last checked: {u.reviewed}</p>}
    </main><footer className="content-footer">© {new Date().getFullYear()} Mind Your Mind</footer></div>
}
