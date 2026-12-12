import { useEffect, useState, type FormEvent } from 'react'
import { supabase } from '../lib/supabase'
import { URGENT_KEY, emptyUrgent, type Urgent } from '../lib/urgentHelp'

export default function UrgentHelpPanel({ userId }: { userId: string }) {
  const [draft, setDraft] = useState<Urgent>(emptyUrgent)
  const [ready, setReady] = useState(false), [message, setMessage] = useState('')
  useEffect(() => {
    void supabase?.from('site_settings').select('setting_value').eq('setting_key', URGENT_KEY).maybeSingle().then(({ data, error }) => {
      if (error) { setMessage('Could not load urgent help details: ' + error.message); return }
      if (data) setDraft({ ...emptyUrgent, ...(data.setting_value as Partial<Urgent>) })
      setReady(true)
    })
  }, [])
  async function save(e: FormEvent) {
    e.preventDefault()
    if (!supabase || !ready) return
    const value = Object.fromEntries(Object.entries(draft).map(([k, v]) => [k, v.trim()]))
    const { error } = await supabase.from('site_settings').upsert({ setting_key: URGENT_KEY, setting_value: value, is_public: true, updated_by: userId })
    setMessage(error ? error.message : 'Urgent help page saved.')
  }
  return <section className="admin-story-list">
    <div className="list-heading"><div><h2>Urgent help page</h2><p>Public at /urgent-help. Only add a number after you have called it and confirmed it, and recheck regularly.</p></div></div>
    <form className="story-editor" onSubmit={save}>
      <label>Introduction (optional)<textarea rows={3} value={draft.intro} onChange={e => setDraft({ ...draft, intro: e.target.value })} /></label>
      <label>Help lines, one per line as: Name | Number | Hours | Note<textarea rows={6} value={draft.lines} onChange={e => setDraft({ ...draft, lines: e.target.value })} placeholder="Service name | phone number | Mon–Fri, 8:30am–5pm | Free call" /></label>
      <label>Where to go at night or on weekends<textarea rows={3} value={draft.afterHours} onChange={e => setDraft({ ...draft, afterHours: e.target.value })} /></label>
      <label>Numbers last checked on (for example, 12 Dec 2026)<input value={draft.reviewed} onChange={e => setDraft({ ...draft, reviewed: e.target.value })} /></label>
      {message && <p className="admin-notice">{message}</p>}
      <button className="button button-primary" disabled={!ready}>Save urgent help page</button>
    </form>
  </section>
}
