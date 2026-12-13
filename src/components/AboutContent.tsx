import { useEffect, useState } from 'react'
import { HandHeart, BookOpen, UsersRound, Handshake, type LucideIcon } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { ABOUT_KEY, aboutDefaults, type AboutContent as Content } from '../lib/about'

const icons: LucideIcon[] = [BookOpen, HandHeart, UsersRound]

export default function AboutContent() {
  const [c, setContent] = useState<Content>(aboutDefaults)
  useEffect(() => {
    if (!supabase) return
    let live = true
    void supabase.from('site_settings').select('setting_value').eq('setting_key', ABOUT_KEY).maybeSingle()
      .then(({ data }) => { if (live && data) setContent({ ...aboutDefaults, ...(data.setting_value as Partial<Content>) }) })
    return () => { live = false }
  }, [])
  const cards = c.cards.split('\n').filter(l => l.trim()).map(l => { const [title, ...rest] = l.split('|'); return { title: title.trim(), text: rest.join('|').trim() } })
  return <>
    <div className="about-statement"><h2>{c.heading}</h2><p>{c.statement}</p></div>
    <div className="public-card-grid">{cards.map((card, i) => { const I = icons[i % icons.length]; return <article className="public-info-card" key={i}><I size={26} /><h3>{card.title}</h3><p>{card.text}</p></article> })}</div>
    {c.partnerText.trim() && <div className="public-callout"><h3><Handshake size={22} style={{ verticalAlign: '-4px', marginRight: 8 }} />{c.partnerTitle}</h3><p>{c.partnerText}</p></div>}
  </>
}
