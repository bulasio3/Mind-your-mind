import { useEffect, useState, type FormEvent } from 'react'
import { supabase } from '../lib/supabase'
import { TRUST_KEY, emptyTrust, type Trust } from '../lib/trust'

export default function TrustPanel({ userId }: { userId: string }) {
  const [draft, setDraft] = useState<Trust>(emptyTrust)
  const [ready, setReady] = useState(false), [message, setMessage] = useState('')
  useEffect(() => {
    void supabase?.from('site_settings').select('setting_value').eq('setting_key', TRUST_KEY).maybeSingle().then(({ data, error }) => {
      if (error) { setMessage('Could not load trust details: ' + error.message); return }
      if (data) setDraft({ ...emptyTrust, ...(data.setting_value as Partial<Trust>) })
      setReady(true)
    })
  }, [])
  async function save(e: FormEvent) {
    e.preventDefault()
    if (!supabase || !ready) return
    const value = Object.fromEntries(Object.entries(draft).map(([k, v]) => [k, v.trim()]))
    const { error } = await supabase.from('site_settings').upsert({ setting_key: TRUST_KEY, setting_value: value, is_public: true, updated_by: userId })
    setMessage(error ? error.message : 'Homepage trust details saved.')
  }
  return <section className="admin-story-list">
    <div className="list-heading"><div><h2>Homepage trust bar</h2><p>Shown under the top of the homepage. Only write what is true. Leave a box empty to hide it.</p></div></div>
    <form className="story-editor" onSubmit={save}>
      <label>Who runs this site (one short sentence)<textarea rows={2} value={draft.whoWeAre} onChange={e => setDraft({ ...draft, whoWeAre: e.target.value })} /></label>
      <label>Content review (only if a qualified professional really reviews it, for example their role and the review date)<textarea rows={2} value={draft.reviewedBy} onChange={e => setDraft({ ...draft, reviewedBy: e.target.value })} /></label>
      {message && <p className="admin-notice">{message}</p>}
      <button className="button button-primary" disabled={!ready}>Save trust details</button>
    </form>
  </section>
}
