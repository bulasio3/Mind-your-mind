import { useEffect, useState } from 'react'
import { Mail, Phone } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { emailLink, phoneLink, useContact, whatsappLink } from '../lib/contact'
import { TALK_KEY, talkDefaults, type Talk } from '../lib/talk'
import WhatsAppIcon from './WhatsAppIcon'

export default function TalkSection() {
  const c = useContact()
  const [t, setTalk] = useState<Talk>(talkDefaults)
  useEffect(() => {
    void supabase?.from('site_settings').select('setting_value').eq('setting_key', TALK_KEY).maybeSingle()
      .then(({ data }) => { if (data) setTalk({ ...talkDefaults, ...(data.setting_value as Partial<Talk>) }) })
  }, [])
  const wa = whatsappLink(c), tel = phoneLink(c), mail = emailLink(c)
  const facts = [['Hours', c.hours], ['Usual reply time', t.replyTime], ['Fee', t.fee], ['Languages', t.languages]].filter(f => f[1])
  const steps = t.steps.split('\n').filter(l => l.trim()).map(l => { const [title, ...rest] = l.split('|'); return [title.trim(), rest.join('|').trim()] })
  return <section className="talk section-wrap" id="talk">
    <div className="talk-card">
      <h2>{t.heading}</h2><p>{t.intro}</p>
      <div className="talk-actions">
        {wa && <a className="talk-main" href={wa} target="_blank" rel="noreferrer"><WhatsAppIcon size={20} /> WhatsApp us</a>}
        {tel && <a href={tel}><Phone size={20} /> Call us</a>}
        {mail && <a href={mail}><Mail size={20} /> Email us</a>}
        {!wa && !tel && !mail && <a href="/contact">Contact details</a>}
      </div>
      {facts.length > 0 && <dl>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
      <small>{t.note} <a href="/urgent-help">See urgent help</a></small>
    </div>
    <div><h3>How it works</h3><ol>{steps.map(([title, text], i) => <li key={i}><strong>{title}</strong><span>{text}</span></li>)}</ol></div>
  </section>
}
