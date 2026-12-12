import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { COMMUNITY_KEY, communityDefaults, type CommunityContent as Content } from '../lib/community'

export default function CommunityContent() {
  const [c, setContent] = useState<Content>(communityDefaults)
  useEffect(() => {
    if (!supabase) return
    let live = true
    void supabase.from('site_settings').select('setting_value').eq('setting_key', COMMUNITY_KEY).maybeSingle()
      .then(({ data }) => { if (live && data) setContent({ ...communityDefaults, ...(data.setting_value as Partial<Content>) }) })
    return () => { live = false }
  }, [])
  const cards = c.cards.split('\n').filter(line => line.trim()).map(line => {
    const [title, ...rest] = line.split('|')
    return { title: title.trim(), text: rest.join('|').trim() }
  })
  return <>
    <div className="public-section-heading"><h2>{c.heading}</h2><p>{c.intro}</p></div>
    <div className="public-card-grid">{cards.map((card, i) => <article className="public-info-card" key={i}><h3>{card.title}</h3><p>{card.text}</p></article>)}</div>
    <div className="public-callout"><h3>{c.noticeTitle}</h3><p>{c.noticeText}</p>
      {c.joinUrl.startsWith('https://') && <a className="button button-primary" href={c.joinUrl} target="_blank" rel="noreferrer">{c.joinLabel}</a>}
      <a className="text-link" href="/safety">Read our community safety principles</a></div>
    <div className="gentle-note"><p><strong>Need help now?</strong> Community spaces are not emergency or clinical services. If someone may be in immediate danger, seek urgent help from a nearby health facility or appropriate local emergency service.</p></div>
  </>
}
